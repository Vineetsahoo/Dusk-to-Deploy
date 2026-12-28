// One sheet of paper in real 3D: it bends in the wind and folds, crease by crease, into a plane.
// Each fold is a turn about a line on the sheet, so running it backwards unfolds it exactly.
const HH = 0.7071, B = 0.12, BODY = 1.36
const S = Math.sin(Math.PI / 8), C = Math.cos(Math.PI / 8), R = Math.SQRT1_2
// [point on the crease, side that moves (unit normal), angle when done]. The wings turn before the halves do.
const OPS = [
  [[0, HH], [R, R], Math.PI * 0.985], [[0, HH], [-R, R], Math.PI * 0.985],
  [[0, HH], [C, S], Math.PI * 0.98], [[0, HH], [-C, S], Math.PI * 0.98],
  [[B, 0], [1, 0], -(BODY - 0.13)], [[-B, 0], [-1, 0], -(BODY - 0.13)],
  [[0, 0], [1, 0], BODY], [[0, 0], [-1, 0], BODY],
]

function build() {
  let faces = [{ p: [[-0.5, -HH], [0.5, -HH], [0.5, HH], [-0.5, HH]], ops: [], m: [1, 0, 0, 1, 0, 0] }]
  const at = (m, [x, y]) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]
  const cut = (o, n, op, flips) => {
    const out = []
    for (const f of faces) {
      const d = f.p.map((v) => { const q = at(f.m, v); return (q[0] - o[0]) * n[0] + (q[1] - o[1]) * n[1] }), side = [[], []]
      f.p.forEach((v, i) => {
        const j = (i + 1) % f.p.length, w = f.p[j]
        if (d[i] > -1e-6) side[0].push(v)
        if (d[i] < 1e-6) side[1].push(v)
        if ((d[i] > 1e-6 && d[j] < -1e-6) || (d[i] < -1e-6 && d[j] > 1e-6)) { const t = d[i] / (d[i] - d[j]), c = [v[0] + (w[0] - v[0]) * t, v[1] + (w[1] - v[1]) * t]; side[0].push(c); side[1].push(c) }
      })
      side.forEach((p, k) => {
        if (p.length < 3) return
        const g = { p, ops: f.ops, m: f.m }
        if (!k && op !== undefined) {
          g.ops = [...f.ops, op]
          if (flips) { const c = 2 * (o[0] * n[0] + o[1] * n[1]), a = 1 - 2 * n[0] * n[0], b = -2 * n[0] * n[1], e = 1 - 2 * n[1] * n[1], m = f.m; g.m = [a * m[0] + b * m[1], b * m[0] + e * m[1], a * m[2] + b * m[3], b * m[2] + e * m[3], a * m[4] + b * m[5] + c * n[0], b * m[4] + e * m[5] + c * n[1]] }
        }
        out.push(g)
      })
    }
    faces = out
  }
  for (let i = 1; i < 8; i++) cut([-0.5 + i / 8, 0], [1, 0])
  for (let i = 1; i < 11; i++) cut([0, -HH + (i / 11) * 2 * HH], [0, 1])
  OPS.forEach(([o, n], i) => cut(o, n, i, i < 4))
  const v = []
  for (const f of faces) for (let i = 1; i < f.p.length - 1; i++) for (const p of [f.p[0], f.p[i], f.p[i + 1]]) v.push({ x: p[0], y: p[1], ops: f.ops })
  return v
}

const VERT = `#version 300 es
in vec3 p;in vec3 n;in vec2 u;uniform mat3 M;uniform vec2 O;uniform float K,A,F,T;out vec3 N;out vec2 U;out float Y;
void main(){vec3 q=M*p*K;N=M*n;U=u;float w=1.-q.z*.42;vec2 s=O+vec2(q.x/A,q.y)/w;Y=s.y;
if(F<2.){s.y=2.*F-s.y;s.x+=sin(s.y*55.+T*2.)*.004;}gl_Position=vec4(s,-q.z*.25,1.);}`
const FRAG = `#version 300 es
precision highp float;in vec3 N;in vec2 U;in float Y;uniform sampler2D X,Z;uniform float F,AL;uniform vec3 L;out vec4 o;
void main(){vec3 n=normalize(N);bool f=gl_FrontFacing;if(F<2.)f=!f;if(!f)n=-n;vec3 c=f?texture(X,U).rgb:texture(Z,U).rgb;
float d=max(dot(n,normalize(vec3(-.45,.75,.62))),0.);vec3 k=mix(vec3(.36,.39,.56),L,.34+.78*d);c*=k;c+=pow(d,14.)*.1;
float a=AL;if(F<2.)a*=.26*smoothstep(-1.15,F,2.*F-Y);o=vec4(c*a,a);}`

export function createPaper(cv, front, back) {
  const gl = cv.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, preserveDrawingBuffer: false })
  if (!gl) return null
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o }
  const pr = gl.createProgram()
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pr); gl.useProgram(pr)
  const V = build(), data = new Float32Array(V.length * 8), U = {}
  for (const k of ['M', 'O', 'K', 'A', 'F', 'T', 'X', 'Z', 'AL', 'L']) U[k] = gl.getUniformLocation(pr, k)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW)
  ;[['p', 3, 0], ['n', 3, 12], ['u', 2, 24]].forEach(([k, n, o]) => { const l = gl.getAttribLocation(pr, k); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, 32, o) })
  V.forEach((v, i) => { data[i * 8 + 6] = v.x + 0.5; data[i * 8 + 7] = 0.5 - v.y / (2 * HH) })
  const tex = [0, 1].map((u) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, t); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t })
  const skin = (u, src) => { gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, tex[u]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR) }
  skin(0, front); skin(1, back)
  gl.uniform1i(U.X, 0); gl.uniform1i(U.Z, 1); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

  const out = [0, 0, 0]
  // f: how far each of the six creases has gone, 0 to 1
  function place(x, y, ops, f, curl, t, lift) {
    let X = x, Y = y, Z = curl * (Math.sin(y * 4.6 - t * 1.7 + x * 1.4) * 0.09 + Math.sin(x * 5.2 + t * 1.2) * 0.05 + x * y * 0.16)
    for (const i of ops) {
      const [o, n, end] = OPS[i], a = end * f[i], s = Math.sin(a), c = Math.cos(a), u = (X - o[0]) * n[0] + (Y - o[1]) * n[1], w = u * c - Z * s
      X += (w - u) * n[0]; Y += (w - u) * n[1]; Z = u * s + Z * c
    }
    out[0] = X; out[1] = Y; out[2] = Z - lift
    return out
  }
  function resize(w, h, d) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); gl.viewport(0, 0, cv.width, cv.height) }
  let blank = true
  function draw(s, time) {
    if (s.alpha <= 0) { if (!blank) { gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); blank = true } return }
    blank = false
    const [a, b, c, d, w, h] = s.folds, f = [a, b, c, d, w, w, h, h], lift = h * B * 0.5, e = 0.004
    for (let i = 0; i < V.length; i++) {
      const v = V[i], k = i * 8
      place(v.x, v.y, v.ops, f, s.curl, time, lift); const x = out[0], y = out[1], z = out[2]
      place(v.x + e, v.y, v.ops, f, s.curl, time, lift); const ax = out[0] - x, ay = out[1] - y, az = out[2] - z
      place(v.x, v.y + e, v.ops, f, s.curl, time, lift); const bx = out[0] - x, by = out[1] - y, bz = out[2] - z
      const nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx, l = Math.hypot(nx, ny, nz) || 1
      data[k] = x; data[k + 1] = y; data[k + 2] = z; data[k + 3] = nx / l; data[k + 4] = ny / l; data[k + 5] = nz / l
    }
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, data)
    const [sx, cx, sy, cy, sz, cz] = [s.rx, s.ry, s.rz].flatMap((q) => [Math.sin(q), Math.cos(q)])
    // turn on the sheet's own axis first, then lean, then swing round
    const m = [[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]], X = [[1, 0, 0], [0, cx, -sx], [0, sx, cx]], Yy = [[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]]
    const mul = (p, q) => p.map((r) => q[0].map((_, j) => r[0] * q[0][j] + r[1] * q[1][j] + r[2] * q[2][j]))
    const roll = [[Math.cos(s.roll || 0), 0, Math.sin(s.roll || 0)], [0, 1, 0], [-Math.sin(s.roll || 0), 0, Math.cos(s.roll || 0)]]
    const M = mul(mul(mul(Yy, X), m), roll)
    gl.uniformMatrix3fv(U.M, true, M.flat())
    gl.uniform2f(U.O, s.x * 2 - 1, 1 - s.y * 2); gl.uniform1f(U.K, s.s * 2); gl.uniform1f(U.A, cv.width / cv.height); gl.uniform1f(U.T, time); gl.uniform1f(U.AL, s.alpha); gl.uniform3fv(U.L, s.light || [1.05, 1, 0.93])
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    if (s.water) { gl.uniform1f(U.F, 1 - s.water * 2); gl.drawArrays(gl.TRIANGLES, 0, V.length); gl.clear(gl.DEPTH_BUFFER_BIT) }
    gl.uniform1f(U.F, 9); gl.drawArrays(gl.TRIANGLES, 0, V.length)
  }
  return { draw, resize, skin }
}

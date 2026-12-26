// One lake, one ridge, one line of pines, and a sky that lives through a whole day behind the page.
const HEX = (s) => s.match(/../g).map((x) => parseInt(x, 16) / 255)
// hour, sky top, sky middle, sky at the horizon, light, far ridge, near ridge, trees, stars, glow, cloud
const K = [
  [19.6, '0b1228', '1f2747', '5a3a4c', 'ffb070', '1f2541', '151b32', '0b1122', 0.55, 0.3, 0.5],
  [21, '070c1b', '101a35', '27304f', 'c9d6ff', '18223f', '10182e', '080d1a', 1, 0.42, 0.42],
  [27.5, '060b19', '0f1a38', '232f55', 'c9d6ff', '16203c', '0e162b', '070c18', 1, 0.42, 0.35],
  [29.4, '101a38', '3d3558', 'b8663f', 'ff9a4d', '2c2846', '1b1c33', '0c1120', 0.45, 0.7, 0.6],
  [30.3, '24386a', 'a9705c', 'f7b155', 'ffc766', '51405a', '2e2a42', '12162a', 0.08, 1.1, 0.8],
  [32.5, '2f64a8', '6a9fd0', 'f6e2b4', 'ffe9b0', '56718f', '34475f', '16243a', 0, 0.85, 0.9],
  [36, '1f5ea8', '5797d2', 'd8ecf6', 'fff4d2', '557c9f', '30506e', '142a44', 0, 0.6, 0.9],
  [39.6, '37598f', '9d9aa8', 'f3bd74', 'ffd27a', '5d5f78', '383c54', '171d33', 0, 0.95, 0.85],
  [41.6, '3b3a66', 'b3624a', 'f89a3c', 'ffb14a', '5c3f52', '35283f', '140f20', 0, 1.2, 0.95],
  [43, '1a1c40', '5a3352', 'd05f3a', 'ff8a45', '37294a', '211b33', '0d0c1b', 0.3, 0.8, 0.8],
  [45, '080e20', '131d3b', '2a2f50', 'c9d6ff', '18213e', '10172c', '080c19', 1, 0.42, 0.42],
].map((k) => k.map((v) => (typeof v === 'string' ? HEX(v) : v)))

const FRAG = `precision highp float;
uniform vec2 R,S;uniform float T,ST,GL,CL,DIM,CX,LIFT,OUT,MOON,ZM,WD;uniform vec4 WIN;uniform vec3 C1,C2,C3,LC,R1,R2,R3;uniform vec2 PT;
const float HZ=.285;
uniform sampler2D NT,HT;uniform float XR;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture2D(NT,(i+f+.5)/256.).r;}
float fb(vec2 p){return n2(p)*.54+n2(p*2.03+3.1)*.29+n2(p*4.1+7.7)*.17;}
vec4 col(float x,float row){return texture2D(HT,vec2(x/XR*.5+.5,row));}
float hi(vec2 v){return (v.x*255.*256.+v.y*255.)/65535.;}
float pine(vec2 p,float h,float e){float y=p.y/h;if(y<-.4||y>1.)return 0.;float k=fract(y*9.);float w=h*.205*(1.-y)*(1.05-.62*k)+h*.004;w*=.86+.28*h1(floor(y*9.)+floor(h*991.)+(p.x>0.?5.:0.));if(y<.03)w=h*.02;return smoothstep(e,-e,abs(p.x)-w);}
float trees(vec2 p,float cell,float lo,float hi,float base,float e){float a=0.;float i=floor(p.x/cell);for(float k=-1.;k<=1.;k++){float c=i+k;float r=h1(c*3.7+cell*100.);vec2 q=vec2(p.x-(c+.5+(r-.5)*.8)*cell,p.y-base);a=max(a,pine(q,mix(lo,hi,h1(c*9.1+1.3)),e));}return a;}
vec3 scene(vec2 p,float px){
 vec4 A=col(p.x,.25);float y1=hi(A.rg),y2=hi(A.ba),y3=hi(col(p.x,.75).rg),e=px*1.2;
 vec2 d=p-S;float l=length(d);vec3 c=C3;
 if(p.y>y1-e){
  float h=clamp((p.y-HZ)/(1.-HZ),0.,1.);
  c=mix(C3,C2,smoothstep(0.,.42,h));c=mix(c,C1,smoothstep(.3,1.,h));
  c+=LC*(exp(-l*6.)*.5+exp(-l*1.9)*.26)*GL;
  if(MOON<.5){float a=atan(d.y,d.x);c+=LC*(.5+.5*sin(a*11.+T*.06))*(.5+.5*sin(a*7.-T*.045+2.))*exp(-l*2.6)*.11*GL;}
  if(ST>.01){vec2 g=vec2(p.x+CX*.02,p.y)*62.;vec2 id=floor(g);float r=h2(id);if(r>.86){vec2 o=fract(g)-.5-(vec2(h2(id+3.),h2(id+9.))-.5)*.7;c+=vec3(1.,.93,.8)*smoothstep(.13*r,.0,length(o))*(.55+.45*sin(T*(1.+r*2.)+r*80.))*ST*smoothstep(.05,.45,h);}
   float mw=fb(vec2(p.x*1.3+p.y*1.7,p.y*3.-p.x*2.))*smoothstep(.42,.0,abs(p.y-.72-p.x*.28));c+=vec3(.16,.19,.34)*mw*mw*ST*1.3;}
  vec2 q=vec2(p.x*1.25+CX*.10+T*.006,p.y*6.5);float cl=smoothstep(.47,.82,fb(q+n2(q*.6)*.8))*smoothstep(.06,.3,h)*smoothstep(1.05,.55,h);
  c=mix(c,mix(C2*1.12+.05,LC,.34+.4*exp(-l*2.))+.03,cl*.62*CL);
  if(l<.06){float disc=smoothstep(.0,-.0035,l-mix(.056,.036,MOON)*mix(.62,1.,smoothstep(.6,1.,R.x/R.y)));vec3 dc=mix(vec3(1.,.95,.78),vec3(.93,.94,.98)-.12*n2(p*46.),MOON);c=mix(c,dc,disc*(1.-cl*.5*CL)*(1.-.95*smoothstep(.3,.75,DIM)));}
 }
 if(p.y<y1+e&&p.y>y2-e){vec3 m1=mix(R1,C3,smoothstep(y1,HZ,p.y)*.5);m1*=.93+.14*n2(vec2(p.x*22.+CX*3.5,p.y*30.));c=mix(c,m1,smoothstep(e,-e,p.y-y1));}
 if(p.y<y2+.05){float t2=p.y>y2-.01?trees(vec2(p.x+CX*.19,p.y),.021,.012,.032,y2-.008,e):0.;c=mix(c,mix(R2,C3,smoothstep(y2,HZ,p.y)*.36),max(t2,smoothstep(e,-e,p.y-y2)));}
 float md=abs(p.y-HZ-.035);if(md<.09)c=mix(c,mix(C3,LC,.25),smoothstep(.09,.0,md)*fb(vec2(p.x*2.+T*.03+CX*.5,p.y*9.))*.5);
 if(p.y<y3+.1)c=mix(c,R3,max(trees(vec2(p.x+CX*.38,p.y),.036,.03,.088,y3-.008,e),smoothstep(e,-e,p.y-y3)));
 return c;}
void main(){
 vec2 p=vec2((gl_FragCoord.x-.5*R.x)/R.y,gl_FragCoord.y/R.y);vec2 raw=p;p.y-=.3;p/=ZM;p.y+=.3;p+=PT*.006;float px=1./R.y/ZM,asp=R.x/R.y;vec3 c;
 if(p.y>HZ)c=scene(p,px);
 else{float dp=HZ-p.y;float w=(n2(vec2(p.x*7.+T*.12,dp*130./(dp*3.+.35)-T*.5))-.5)*(.012+dp*.12);vec2 q=vec2(p.x+w,HZ+dp*1.12+abs(w)*.5);c=scene(q,px*3.)*mix(.86,.5,smoothstep(0.,.28,dp));
  float col=exp(-abs(p.x-S.x)*mix(9.,3.5,dp*3.))*GL;float gl=smoothstep(.63,.9,n2(vec2(p.x*16.,dp*230./(dp*2.5+.4)-T*.7)));c+=LC*gl*col*.75*smoothstep(-.1,.2,S.y);c+=C2*smoothstep(.75,.95,n2(vec2(p.x*9.+T*.1,dp*190.)))*.08;
  c=mix(c,mix(C3,LC,.3),smoothstep(.012,0.,dp)*.35);}
 vec2 f=p+PT*.022;float ex=asp*.5/ZM+OUT;float g=0.,e=px*1.4;
 if(abs(f.x)>ex-.36&&f.y<.95)for(float i=0.;i<4.;i++){float s=h1(i*7.3+1.),H=mix(.72,.27,i/3.);if(f.x<0.)g=max(g,pine(vec2(f.x+ex-.015-i*.075+s*.03-.02*h1(i*3.1+8.),f.y+.03-LIFT*.05),H*(.8+.35*h1(i*3.1+8.)),e));else g=max(g,pine(vec2(f.x-ex+.015+i*.075-s*.03,f.y+.03-LIFT*.05),H*(.85+.3*s),e));}
 float bank=hi(col(f.x,.75).ba)+.16*smoothstep(.32,0.,ex-abs(f.x))*step(0.,.3-OUT);g=max(g,smoothstep(e,-e,f.y-bank));c=mix(c,R3*.62,g);
 vec3 night=vec3(.035,.058,.108);vec2 wq=abs(raw-WIN.xy)-WIN.zw+.03;float wd=length(max(wq,0.))+min(max(wq.x,wq.y),0.)-.03;c=mix(c,night,mix(DIM,.9*smoothstep(-.0015,.0015,wd),WD));
 c*=1.-.28*pow(length(vec2(p.x/asp,p.y-.5))*1.25,3.);c+=(h2(gl_FragCoord.xy+fract(T))-.5)*.014;
 gl_FragColor=vec4(c,1.);}`

export function createWorld(cv, still) {
  const s = { hour: 20, dim: 0, cx: 0, lift: 0, out: 0, zoom: 1, px: 0, py: 0, wd: 0, win: [0, 0, 1, 1], on: true }
  const gl = cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' })
  if (!gl) return { s, draw() {}, resize() {} }
  const sh = (t, src) => { const o = gl.createShader(t); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o }
  const pr = gl.createProgram()
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'))
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG))
  gl.linkProgram(pr); gl.useProgram(pr)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  const U = {}
  for (const n of ['R', 'S', 'T', 'ST', 'GL', 'CL', 'DIM', 'CX', 'LIFT', 'OUT', 'MOON', 'ZM', 'WD', 'WIN', 'C1', 'C2', 'C3', 'LC', 'R1', 'R2', 'R3', 'PT', 'NT', 'HT', 'XR']) U[n] = gl.getUniformLocation(pr, n)
  // Noise is one lookup, and the skyline is worked out once per column instead of once per pixel.
  const tex = (u, f, w) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, t); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, f); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, f); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w) }
  let sd = 7
  const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647
  tex(0, gl.LINEAR, gl.REPEAT); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, 256, 256, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, new Uint8Array(65536).map(() => rnd() * 256))
  tex(1, gl.NEAREST, gl.CLAMP_TO_EDGE)
  const N = 2048, cols = new Uint8Array(N * 8), H1 = new Float32Array(4096).map(rnd)
  const n1 = (x) => { const i = Math.floor(x); let f = x - i; f = f * f * (3 - 2 * f); const a = H1[i & 4095]; return a + (H1[(i + 1) & 4095] - a) * f }
  const fr = (x) => n1(x) * 0.52 + n1(x * 2.13 + 40) * 0.26 + n1(x * 4.7 + 90) * 0.13 + n1(x * 11 + 20) * 0.06 + n1(x * 27) * 0.03
  const HZ = 0.285
  let key = ''
  function skyline(XR) {
    const c = s.cx, k = `${c.toFixed(4)}|${XR.toFixed(3)}`
    if (k === key) return
    key = k
    const put = (o, v) => { v = Math.max(0, Math.min(65535, v * 65535)) | 0; cols[o] = v >> 8; cols[o + 1] = v & 255 }
    for (let i = 0; i < N; i++) {
      const x = ((i + 0.5) / N * 2 - 1) * XR
      put(i * 4, HZ + 0.055 + 0.27 * fr(x * 1.35 + c * 0.16 + 3) * (0.75 + 0.25 * Math.sin(x * 1.6 + c * 0.12 + 1)))
      put(i * 4 + 2, HZ + 0.012 + 0.15 * fr(x * 1.9 + c * 0.36 + 11))
      put((N + i) * 4, HZ + 0.006 + 0.028 * fr(x * 2.6 + c + 20))
      put((N + i) * 4 + 2, 0.035 + 0.03 * fr(x * 3 + c * 1.7))
    }
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, N, 2, 0, gl.RGBA, gl.UNSIGNED_BYTE, cols)
  }
  let q = innerWidth < 900 ? 1.1 : Math.min(0.9, Math.sqrt(1.25e6 / (innerWidth * innerHeight))), last = ''
  const resize = () => { const w = Math.round(innerWidth * q), h = Math.round(innerHeight * q); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); last = '' } }
  resize()
  const mix = (a, b, t) => (Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * t) : a + (b - a) * t)
  let slow = 0, prev = 0
  function draw(time) {
    if (!s.on) return
    // If a machine can't keep up, lower the resolution of the backdrop instead of dropping frames.
    const dt = time - prev; prev = time
    slow = slow * 0.96 + (dt > 0.024 && dt < 0.2 ? 0.04 : 0)
    if (slow > 0.6 && q > 0.45) { q *= 0.8; slow = 0; resize() }
    const t = still ? 12 : time
    if (still) { const k = [s.hour, s.dim, s.cx, cv.width].join(); if (k === last) return; last = k }
    let i = 0
    while (i < K.length - 2 && s.hour > K[i + 1][0]) i++
    const a = K[i], b = K[i + 1], f = Math.min(1, Math.max(0, (s.hour - a[0]) / (b[0] - a[0]))), v = a.map((x, n) => mix(x, b[n], f))
    const h = s.hour, moon = h < 28.6 || h > 43.6, asp = innerWidth / innerHeight, wide = Math.min(1, asp / 1.5)
    const day = (h - 29.7) / 13
    const sx = moon ? (asp < 0.8 ? 0.155 : 0.4 * wide) : (-0.34 + day * 0.84) * wide, sy = moon ? (asp < 0.8 ? 0.868 : 0.8) : 0.255 + 0.36 * Math.sin(Math.PI * Math.min(1, Math.max(0, day)))
    let glow = v[9]
    glow *= Math.min(1, Math.abs(h - 28.6) / 0.5, Math.abs(h - 43.6) / 0.4) // sun and moon trade places in the dark
    gl.uniform2f(U.R, cv.width, cv.height); gl.uniform2f(U.S, sx, sy - (Math.abs(h - 28.6) < 0.4 || Math.abs(h - 43.6) < 0.4 ? 3 : 0)); gl.uniform1f(U.T, t % 3600)
    ;['C1', 'C2', 'C3', 'LC', 'R1', 'R2', 'R3'].forEach((n, k) => gl.uniform3fv(U[n], v[k + 1]))
    gl.uniform1f(U.ST, v[8]); gl.uniform1f(U.GL, glow); gl.uniform1f(U.CL, v[10]); gl.uniform1f(U.MOON, moon ? 1 : 0)
    gl.uniform1f(U.DIM, s.dim); gl.uniform1f(U.CX, s.cx); gl.uniform1f(U.LIFT, s.lift); gl.uniform1f(U.OUT, s.out); gl.uniform1f(U.ZM, s.zoom); gl.uniform1f(U.WD, s.wd); gl.uniform4fv(U.WIN, s.win); gl.uniform2f(U.PT, s.px, s.py)
    const XR = asp * 0.5 + 0.12
    skyline(XR); gl.uniform1f(U.XR, XR); gl.uniform1i(U.NT, 0); gl.uniform1i(U.HT, 1)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
  return { s, draw, resize }
}

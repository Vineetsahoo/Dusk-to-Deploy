// The delivery chronograph, drawn as five separate layers so it can sit flat, tilt, or come apart.
const TAU = Math.PI * 2
const f = (n) => +n.toFixed(1)
export const STAGES = ['Stage', 'Canary', 'Ship', 'Observe', 'Alert', 'Rollback', 'Learn', 'Commit', 'Build', 'Test', 'Scan', 'Package']

/** Gear outline. r is the pitch radius, so two gears mesh when their centres are r1 + r2 apart. */
export function gearPath(n, r, depth = r / n * 2.1) {
  const ro = r + depth * 0.5, ri = r - depth * 0.62, p = TAU / n
  let d = ''
  for (let i = 0; i < n; i++) {
    const a = i * p
    const pts = [[ri, -0.3], [ro, -0.15], [ro, 0.15], [ri, 0.3]]
    d += pts.map(([q, o], k) => `${i || k ? 'L' : 'M'}${f(q * Math.cos(a + o * p))} ${f(q * Math.sin(a + o * p))}`).join('')
    d += `A${f(ri)} ${f(ri)} 0 0 1 ${f(ri * Math.cos(a + 0.7 * p))} ${f(ri * Math.sin(a + 0.7 * p))}`
  }
  return d + 'Z'
}
/** Spoke windows cut out of a gear, as extra subpaths for fill-rule evenodd. */
export function spokes(k, r0, r1, gap = 0.2) {
  let d = ''
  for (let i = 0; i < k; i++) {
    const a = (i / k) * TAU + gap / 2, b = ((i + 1) / k) * TAU - gap / 2, g = gap * 0.55
    d += `M${f(r1 * Math.cos(a))} ${f(r1 * Math.sin(a))}A${f(r1)} ${f(r1)} 0 0 1 ${f(r1 * Math.cos(b))} ${f(r1 * Math.sin(b))}L${f(r0 * Math.cos(b - g))} ${f(r0 * Math.sin(b - g))}A${f(r0)} ${f(r0)} 0 0 0 ${f(r0 * Math.cos(a + g))} ${f(r0 * Math.sin(a + g))}Z`
  }
  return d
}
export const hole = (r) => `M${r} 0A${r} ${r} 0 1 0 ${-r} 0A${r} ${r} 0 1 0 ${r} 0Z`

const ticks = (n, r0, r1, skip = () => false) => Array.from({ length: n }, (_, i) => {
  if (skip(i)) return ''
  const a = (i / n) * TAU, c = Math.cos(a), s = Math.sin(a)
  return `M${f(r0 * c)} ${f(r0 * s)}L${f(r1 * c)} ${f(r1 * s)}`
}).join('')

let uid = 0
const svg = (cls, body, defs = '') => `<svg class="wl ${cls}" viewBox="-400 -400 800 800" aria-hidden="true"><defs>${defs}</defs>${body}</svg>`
const gold = (id) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#FFE3A3"/><stop offset=".22" stop-color="#F2A93B"/><stop offset=".48" stop-color="#8F5A12"/><stop offset=".7" stop-color="#F2A93B"/><stop offset=".86" stop-color="#FFD27A"/><stop offset="1" stop-color="#A56A1A"/></linearGradient>`

// Going train: [x, y, teeth, spokes, tone]. Each gear meshes with the one before it.
const TRAIN = (() => {
  const m = 7.4, out = []
  const spec = [[30, 5, 0, 'b'], [16, 0, -38, 's'], [24, 5, 28, 'b'], [14, 0, 118, 's'], [26, 6, 172, 'b'], [15, 0, 232, 's'], [20, 4, 282, 'b']]
  let x = -92, y = -74
  spec.forEach(([n, k, ang, tone], i) => {
    const r = (n * m) / 2
    let ph = 0
    if (i) {
      const p = out[i - 1], t = (ang * Math.PI) / 180
      x = p.x + (p.r + r) * Math.cos(t)
      y = p.y + (p.r + r) * Math.sin(t)
      ph = t + Math.PI - Math.PI / n + ((t - p.ph) * p.n) / n
    }
    out.push({ x, y, n, r, k, tone, ph, ratio: i ? (-out[i - 1].ratio * out[i - 1].n) / n : 1 })
  })
  return out
})()

export function movement() {
  const id = `m${uid++}`
  const g = TRAIN.map((t, i) => `<g transform="translate(${f(t.x)} ${f(t.y)})"><g class="gear" data-i="${i}" transform="rotate(${f((t.ph * 180) / Math.PI)})"><path fill-rule="evenodd" fill="${t.tone === 'b' ? `url(#${id})` : '#5B97E6'}" stroke="#0B1220" stroke-width="1.5" d="${gearPath(t.n, t.r)}${t.k ? spokes(t.k, t.r * 0.28, t.r * 0.76) : ''}"/></g><circle r="11" fill="#0B1220"/><circle r="7" fill="#E2574C"/><circle cx="-2" cy="-2.500" r="2" fill="#fff" opacity=".8"/></g>`).join('')
  let spring = 'M0 0'
  for (let a = 0; a < 26; a += 0.25) spring += `L${f((6 + a * 2.6) * Math.cos(a))} ${f((6 + a * 2.6) * Math.sin(a))}`
  return svg('l-move', `<circle r="286" fill="#101a30" stroke="url(#${id})" stroke-width="5"/><path d="${ticks(80, 262, 276)}" stroke="#F2A93B" stroke-opacity=".35" stroke-width="2"/><g transform="translate(120 170)"><path d="${spring}" fill="none" stroke="#9CC6F5" stroke-width="2.500"/></g>${g}`, gold(id))
}
/** Turn every gear in a movement layer by the angle of the first one. */
export function turn(root, deg) {
  const list = root._gears || (root._gears = [...root.querySelectorAll('.gear')])
  list.forEach((e, i) => { const t = TRAIN[i]; e.setAttribute('transform', `rotate(${f((t.ph * 180) / Math.PI + deg * t.ratio)})`) })
}

export function caseBack(mark) {
  const id = `c${uid++}`
  const crown = (a, w, h) => `<g transform="rotate(${a}) translate(334 0)"><rect y="${-h / 2}" width="${w}" height="${h}" rx="5" fill="url(#${id})"/><path d="${Array.from({ length: 6 }, (_, i) => `M10 ${f(-h / 2 + 4 + i * ((h - 8) / 5))}H${w - 4}`).join('')}" stroke="#5d3a08" stroke-width="2"/></g>`
  return svg('l-back', `${crown(-30, 46, 34)}${crown(0, 50, 48)}${crown(30, 46, 34)}<circle r="338" fill="url(#${id})"/><circle r="306" fill="#0D1427" stroke="#5d3a08" stroke-width="2"/><circle r="252" fill="none" stroke="#F2A93B" stroke-opacity=".5"/><path id="${id}p" d="M0 270A270 270 0 1 1 .1 270" fill="none"/><text class="ring-t" font-size="19" letter-spacing="5.500" fill="#F2A93B"><textPath href="#${id}p">DELIVERY CHRONOGRAPH · MADE IN CHENNAI · 13.0827° N 80.2707° E · TESTED 144 TIMES ·</textPath></text><g transform="scale(.12) translate(-2117 -2160)"><path fill="#EDEBE4" d="${mark[0][1]}"/><path fill="#F2A93B" d="${mark[1][1]}"/></g>`, gold(id))
}

const sub = (x, y, v, label, seg) => `<g class="sub" transform="translate(${x} ${y})"><circle r="78" fill="#0B1220" stroke="#2a3a5c" stroke-width="2"/><path d="${ticks(12, 66, 73)}" stroke="#8FA3BF" stroke-width="1.5"/><circle class="arc" r="56" fill="none" stroke="#F2A93B" stroke-width="5" pathLength="100" stroke-dasharray="${seg}" transform="rotate(-90)"/><text class="num" y="10" text-anchor="middle" font-size="40" data-v="${v}">${v}</text><text class="lab" y="32" text-anchor="middle" font-size="13">${label}</text></g>`

export function dial() {
  const id = `d${uid++}`, R = 295
  const words = STAGES.map((w, i) => {
    const low = i > 3 && i < 9 // the lower half reads left to right too
    const pos = low ? ((i * 30 - 180 + 360) % 360) : i * 30
    const pct = low ? 50 - (pos > 180 ? pos - 360 : pos) / 3.6 : (((pos + 180) % 360) / 360) * 100
    return `<text class="stage" data-i="${i}" font-size="20" letter-spacing="4" text-anchor="middle"><textPath href="#${id}${low ? 'l' : 'u'}" startOffset="${f(pct)}%">${w.toUpperCase()}</textPath></text>`
  }).join('')
  let wave = ''
  for (let r = 24; r < 256; r += 9) wave += `<circle r="${r}"/>`
  return svg('l-dial', `<circle r="318" fill="#0B1220"/><circle r="262" fill="url(#${id})" stroke="#F2A93B" stroke-width="2.500"/><g fill="none" stroke="#9CC6F5" stroke-opacity=".09">${wave}</g><path id="${id}u" d="M0 ${R - 7}A${R - 7} ${R - 7} 0 1 1 .1 ${R - 7}" fill="none"/><path id="${id}l" d="M0 ${-R - 7}A${R + 7} ${R + 7} 0 1 0 .1 ${-R - 7}" fill="none"/>${words}<path d="${ticks(60, 240, 250, (i) => i % 5 === 0)}" stroke="#8FA3BF" stroke-width="1.5"/><path d="${ticks(12, 232, 252)}" stroke="#F2A93B" stroke-width="5"/><text class="brand" y="-150" text-anchor="middle" font-size="31" letter-spacing="5">VINEET SAHOO</text><text class="brand-s" y="-117" text-anchor="middle" font-size="26">delivery chronograph</text>${sub(-132, 14, 144, 'TESTS', '100 0')}${sub(132, 14, 4, 'PROJECTS', '22 3')}${sub(0, 156, 2, 'CERTS', '47 3')}`,
    `<radialGradient id="${id}" cy=".4"><stop stop-color="#27467f"/><stop offset=".6" stop-color="#172a50"/><stop offset="1" stop-color="#0E1830"/></radialGradient>`)
}
export function hands() {
  const id = `h${uid++}`
  let trail = ''
  for (let i = 0; i < 12; i++) { const a = (-i * 3.2 * Math.PI) / 180, b = (-(i + 1) * 3.2 * Math.PI) / 180; trail += `<path d="M0 0L${f(238 * Math.sin(a))} ${f(-238 * Math.cos(a))}L${f(238 * Math.sin(b))} ${f(-238 * Math.cos(b))}Z" fill="#F2A93B" opacity="${f(0.3 - i * 0.024) || 0.05}"/>` }
  return svg('l-hands', `<g class="hand">${trail}<path d="M-3 0L-1.500 -236H1.500L3 0Z" fill="#FFF1D2"/><path d="M-6 0L-3.500 56H3.500L6 0Z" fill="url(#${id})"/><circle cy="58" r="13" fill="url(#${id})"/><circle cy="-232" r="7" fill="#FFFBEF"/><circle cy="-232" r="15" fill="#FFD27A" opacity=".35"/></g><circle r="22" fill="url(#${id})" stroke="#5d3a08" stroke-width="2"/><circle r="8" fill="#0B1220"/>`, gold(id))
}
export function crystal() {
  const id = `g${uid++}`
  return svg('l-glass', `<path fill-rule="evenodd" fill="url(#${id})" d="${hole(342)}${hole(314)}"/><path d="${ticks(180, 319, 334)}" stroke="#5d3a08" stroke-width="2.200" stroke-opacity=".75"/><circle r="342" fill="none" stroke="#FFE3A3" stroke-width="1.5"/><path d="M-262 -60A268 268 0 0 1 60 -262L-150 42A268 268 0 0 1 -262 -60Z" fill="url(#${id}g)"/>`, `${gold(id)}<linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity=".03"/></linearGradient>`)
}

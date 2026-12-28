// Six album covers and their records, drawn once on canvas in the site's own colours.
const INK = '#0B1220', BONE = '#EDEBE4', AMBER = '#F2A93B', BUTTER = '#FFD27A', COPPER = '#C8651F', RUST = '#9C4B26', BLUE = '#5B97E6', ICE = '#9CC6F5', NAVY = '#22335C', PLUM = '#4a3a78'
const TAU = Math.PI * 2
const seeded = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647
const circle = (c, x, y, r, f) => { c.beginPath(); c.arc(x, y, r, 0, TAU); if (f) { c.fillStyle = f; c.fill() } }
const grad = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g }
const ball = (c, x, y, r, a, b) => { const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, 0, x, y, r * 1.1); g.addColorStop(0, a); g.addColorStop(1, b); circle(c, x, y, r, g) }
const type = (c, lines, x, y, size, color, align = 'left', gap = 0.98) => { c.fillStyle = color; c.textAlign = align; c.font = `700 ${size}px "Space Grotesk Variable", sans-serif`; c.letterSpacing = `${-size * 0.04}px`; lines.forEach((l, i) => c.fillText(l, x, y + i * size * gap)); c.letterSpacing = '0px' }
const small = (c, t, x, y, color, align = 'left', size = 22) => { c.fillStyle = color; c.textAlign = align; c.font = `italic ${size * 1.35}px "Instrument Serif", serif`; c.fillText(t, x, y) }

// Every cover is a 600 square.
const ART = [
  // the award: a low sun and its reflection
  (c) => {
    c.fillStyle = grad(c, 0, 0, 0, 600, '#1a2850', '#6d4560', '#d07a3c'); c.fillRect(0, 0, 600, 390)
    ball(c, 338, 268, 132, '#FFE9B5', AMBER)
    c.fillStyle = INK; c.beginPath(); c.moveTo(0, 390); for (let x = 0; x <= 600; x += 10) c.lineTo(x, 362 - Math.sin(x * 0.011 + 0.6) * 34 - Math.sin(x * 0.033) * 8); c.lineTo(600, 400); c.lineTo(0, 400); c.fill()
    c.fillStyle = grad(c, 0, 390, 0, 600, '#14284f', INK); c.fillRect(0, 390, 600, 210)
    for (let i = 0; i < 11; i++) { const w = 134 - i * 7 + (i % 3) * 14; c.fillStyle = i % 2 ? AMBER : BUTTER; c.globalAlpha = 1 - i * 0.075; c.beginPath(); c.roundRect(338 - w + (i % 2 ? 8 : -8), 404 + i * 13, w * 2, 6, 3); c.fill() } c.globalAlpha = 1
    c.save(); c.translate(498, 132); c.rotate(-0.35); c.fillStyle = BONE; c.beginPath(); c.moveTo(70, -20); c.lineTo(-60, 0); c.lineTo(-22, 16); c.fill(); c.fillStyle = '#b9b3a4'; c.beginPath(); c.moveTo(70, -20); c.lineTo(-22, 16); c.lineTo(-14, 46); c.fill(); c.restore()
    type(c, ['Best DevOps', 'Project'], 34, 66, 50, BONE); small(c, '2026', 562, 572, BUTTER, 'right', 26); small(c, 'Mora AI', 36, 572, BONE, 'left', 26)
  },
  // AI: orbits and small planets
  (c) => {
    c.fillStyle = '#17132e'; c.fillRect(0, 0, 600, 600)
    ;[262, 214, 166, 118, 72].forEach((r, i) => { c.lineWidth = 27; c.strokeStyle = grad(c, 300 - r, 300 - r, 300 + r, 300 + r, [PLUM, '#7a4a86', BLUE, '#6d56b0', COPPER][i], '#17132e', [BLUE, ICE, PLUM, AMBER, BUTTER][i]); c.beginPath(); c.arc(300, 318, r, 0, TAU); c.stroke() })
    c.fillStyle = BUTTER; c.beginPath(); c.moveTo(300, 262); c.quadraticCurveTo(306, 312, 356, 318); c.quadraticCurveTo(306, 324, 300, 374); c.quadraticCurveTo(294, 324, 244, 318); c.quadraticCurveTo(294, 312, 300, 262); c.fill()
    ball(c, 118, 440, 46, BUTTER, COPPER); ball(c, 452, 240, 24, ICE, '#35508f'); ball(c, 392, 456, 31, '#ffb98a', RUST); ball(c, 210, 176, 15, BONE, BLUE)
    type(c, ['AI', 'Practitioner'], 32, 62, 46, BONE); small(c, 'AWS', 566, 572, BUTTER, 'right', 28)
  },
  // cloud: one shape, traced over and over
  (c) => {
    c.fillStyle = grad(c, 0, 0, 600, 600, '#a9cef8', '#5B97E6'); c.fillRect(0, 0, 600, 600)
    for (let k = 13; k >= 0; k--) {
      const s = 0.4 + k * 0.098; c.save(); c.translate(300, 392); c.scale(s, s); c.translate(-300, -330)
      c.beginPath(); c.moveTo(170, 430); c.bezierCurveTo(78, 428, 76, 306, 164, 298); c.bezierCurveTo(168, 184, 320, 156, 366, 246); c.bezierCurveTo(440, 214, 506, 280, 478, 340); c.bezierCurveTo(540, 366, 512, 432, 452, 430); c.closePath()
      c.fillStyle = k % 2 ? '#14284f' : k ? ['#5B97E6', '#9CC6F5', '#EDEBE4'][(k / 2) % 3] : AMBER; c.fill(); c.restore()
    }
    type(c, ['Cloud', 'Practitioner'], 32, 62, 46, INK); small(c, 'AWS', 566, 572, BONE, 'right', 28)
  },
  // Linux: a prompt, printed large
  (c) => {
    c.fillStyle = AMBER; c.fillRect(0, 0, 600, 600)
    c.save(); c.beginPath(); c.rect(0, 0, 600, 600); c.clip()
    const r = seeded(11); for (let y = 0; y < 50; y++) for (let x = 0; x < 50; x++) { const d = Math.hypot(x - 32, y - 30) / 30; if (r() > d * 0.92) circle(c, x * 12 + 6, y * 12 + 6, Math.max(0.6, 5.6 * (1 - d * 0.7)), '#DE8F24') }
    c.strokeStyle = INK; c.lineWidth = 74; c.lineJoin = 'miter'; c.beginPath(); c.moveTo(96, 176); c.lineTo(262, 322); c.lineTo(96, 468); c.stroke(); c.fillStyle = INK; c.fillRect(306, 432, 214, 74); c.restore()
    type(c, ['Linux system', 'administration'], 32, 62, 44, INK); small(c, 'AR Network Nuts', 566, 572, INK, 'right', 25)
  },
  // Youth for Change: a heart rising like a sun
  (c) => {
    c.fillStyle = RUST; c.fillRect(0, 0, 600, 600)
    c.save(); c.translate(300, 352); for (let i = 0; i < 28; i++) { c.rotate(TAU / 28); c.fillStyle = i % 2 ? COPPER : '#8a3f1f'; c.beginPath(); c.moveTo(0, 0); c.lineTo(-52, -620); c.lineTo(52, -620); c.fill() } c.restore()
    ;[[1.5, INK], [1.27, AMBER], [1.04, BONE], [0.8, COPPER], [0.54, BUTTER]].forEach(([s, f]) => { c.save(); c.translate(300, 352); c.scale(s, s); c.fillStyle = f; c.beginPath(); c.moveTo(0, 116); c.bezierCurveTo(-150, 20, -132, -92, -64, -96); c.bezierCurveTo(-28, -98, -8, -72, 0, -52); c.bezierCurveTo(8, -72, 28, -98, 64, -96); c.bezierCurveTo(132, -92, 150, 20, 0, 116); c.fill(); c.restore() })
    type(c, ['Youth for', 'Change'], 32, 66, 50, BONE); small(c, 'CHD India', 566, 572, BONE, 'right', 27)
  },
  // Electronic Arts: a controller taken apart
  (c) => {
    c.fillStyle = PLUM; c.fillRect(0, 0, 600, 600)
    c.fillStyle = '#362a5e'; for (let y = 0; y < 10; y++) for (let x = y % 2; x < 10; x += 2) c.fillRect(x * 60, y * 60, 60, 60)
    c.fillStyle = BUTTER; c.beginPath(); c.roundRect(72, 262, 250, 84, 12); c.roundRect(155, 179, 84, 250, 12); c.fill(); circle(c, 197, 304, 25, PLUM)
    ball(c, 446, 214, 56, '#ffc58c', COPPER); ball(c, 524, 316, 40, ICE, BLUE); ball(c, 378, 330, 40, BONE, '#b9b3a4'); ball(c, 450, 430, 56, BUTTER, AMBER)
    c.strokeStyle = BONE; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i <= 60; i++) c.lineTo(66 + i * 4.6, 494 + Math.sin(i * 0.52) * 19); c.stroke()
    type(c, ['Software', 'engineering'], 32, 62, 46, BONE); small(c, 'Electronic Arts', 566, 572, BONE, 'right', 27)
  },
]
// [vinyl, second colour, how the second colour is mixed in]
const VINYL = [['#E09A2C', '#FFDF9C', 'swirl'], ['#2a2158', '#7e6cd0', 'haze'], ['#3a6fb8', '#bcdcff', 'swirl'], ['#0d1322', '#F2A93B', 'none'], ['#b2562a', '#FFD27A', 'splat'], ['#7a68b8', '#2c2150', 'splat']]

const board = (n) => { const e = document.createElement('canvas'); e.width = e.height = n; return e }
export function cover(k, n) { const e = board(n), c = e.getContext('2d'); c.scale(n / 600, n / 600); ART[k](c); return e }

// The sleeve: cover, worn edges, and a slit of shadow where the record comes out.
export function sleeve(art, n) {
  const e = board(n), c = e.getContext('2d'); c.drawImage(art, 0, 0, n, n)
  c.fillStyle = grad(c, 0, 0, n, n, 'rgba(255,255,255,.1)', 'rgba(128,128,128,0)', 'rgba(5,8,18,.14)'); c.fillRect(0, 0, n, n)
  c.fillStyle = grad(c, n * 0.95, 0, n, 0, 'rgba(5,8,18,0)', 'rgba(5,8,18,.5)'); c.fillRect(n * 0.95, 0, n * 0.05, n)
  c.fillStyle = 'rgba(255,255,255,.28)'; c.fillRect(0, 0, n, 1.5); c.fillRect(0, 0, 1.5, n)
  return e
}
export function record(k, art, n) {
  const e = board(n), c = e.getContext('2d'), [a, b, how] = VINYL[k], r = seeded(k * 97 + 13), R = n / 2
  c.beginPath(); c.arc(R, R, R - 1, 0, TAU); c.clip(); c.fillStyle = a; c.fillRect(0, 0, n, n); c.fillStyle = c.strokeStyle = b
  if (how === 'splat') for (let i = 0; i < 260; i++) { const q = r() * TAU, d = Math.sqrt(r()) * R, s = r() ** 3 * n * 0.03 + 1; c.globalAlpha = 0.9; c.beginPath(); c.ellipse(R + Math.cos(q) * d, R + Math.sin(q) * d, s * (1.5 + r() * 2.4), s, q, 0, TAU); c.fill() }
  if (how === 'swirl') for (let i = 0; i < 9; i++) { c.globalAlpha = 0.2; c.lineWidth = n * 0.05; c.beginPath(); for (let j = 0; j < 40; j++) { const q = i * 0.7 + j * 0.055, d = R * (0.2 + j * 0.022); c.lineTo(R + Math.cos(q) * d, R + Math.sin(q) * d) } c.stroke() }
  if (how === 'haze') { const g = c.createRadialGradient(R * 0.7, R * 0.6, 0, R, R, R); g.addColorStop(0, b); g.addColorStop(1, a); c.globalAlpha = 0.7; c.fillStyle = g; c.fillRect(0, 0, n, n) }
  c.globalAlpha = 1; c.lineWidth = n / 700
  for (let q = R * 0.4; q < R * 0.985; q += n / 360) { const gap = Math.round(q / (n / 360)) % 27 < 2; c.strokeStyle = gap ? 'rgba(255,255,255,.2)' : r() > 0.5 ? `rgba(255,255,255,${0.03 + r() * 0.1})` : `rgba(0,0,0,${0.1 + r() * 0.24})`; c.beginPath(); c.arc(R, R, q, 0, TAU); c.stroke() }
  c.lineWidth = n * 0.012; c.strokeStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.arc(R, R, R * 0.99, 0, TAU); c.stroke()
  c.save(); c.beginPath(); c.arc(R, R, R * 0.36, 0, TAU); c.clip(); c.drawImage(art, 60, 60, art.width - 120, art.height - 120, R * 0.64, R * 0.64, R * 0.72, R * 0.72); c.restore()
  c.lineWidth = n * 0.006; c.strokeStyle = 'rgba(5,8,18,.5)'; c.beginPath(); c.arc(R, R, R * 0.36, 0, TAU); c.stroke(); circle(c, R, R, R * 0.03, INK)
  return e
}
// Light on the platter. It stays put while the record turns under it.
export function shine(n) {
  const e = board(n), c = e.getContext('2d'), R = n / 2, g = c.createConicGradient(0.42, R, R)
  ;[[0, 0], [0.07, 0], [0.14, 0.28], [0.21, 0], [0.5, 0], [0.62, 0.2], [0.72, 0], [1, 0]].forEach(([s, a]) => g.addColorStop(s, `rgba(255,255,255,${a})`))
  c.fillStyle = g; c.beginPath(); c.arc(R, R, R * 0.985, 0, TAU); c.arc(R, R, R * 0.365, 0, TAU, true); c.fill()
  return e
}
export function strobe(n) {
  const e = board(n), c = e.getContext('2d'), R = n / 2
  circle(c, R, R, R, '#0B1220'); c.lineWidth = n * 0.006; c.strokeStyle = '#6d86b0'; c.beginPath(); c.arc(R, R, R * 0.988, 0, TAU); c.stroke()
  for (let i = 0; i < 90; i++) circle(c, R + Math.cos((i / 90) * TAU) * R * 0.965, R + Math.sin((i / 90) * TAU) * R * 0.965, n * 0.0036, BUTTER)
  return e
}

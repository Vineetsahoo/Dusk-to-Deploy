// One change, one night, one sheet of paper. It arrives as a note, folds into a plane while the tests light a runway,
// takes off, and glides over a quiet lake at dawn. Everything is a function of the scroll, so rolling back unfolds it.
import { gsap } from 'gsap'
import mark from './mark.json'
import { createPaper } from './paper.js'
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ss = (x) => { x = clamp(x); return x * x * (3 - 2 * x) }, lerp = (a, b, t) => a + (b - a) * t
const HOURS = [20.95, 21.07, 22.5, 23.67, 30.25], N = 4, PAN = 0.84, TESTS = 144
const LIST = ['What can break?', 'What does done look like?', 'Who is waiting on this?', 'What if it goes wrong?']
// Where the sheet is: [time, x, y, size, lean, swing, spin, wind]. Time runs 0 to 5: opening, four steps, the end.
const WIDE = [
  [0, 0.77, 0.34, 0.25, -0.5, -0.75, 0.5, 1.2], [0.5, 0.74, 0.38, 0.36, -0.3, -0.5, 0.2, 0.9], [0.85, 0.72, 0.45, 0.53, 0, -0.16, -0.07, 0.22], [1.35, 0.72, 0.45, 0.53, 0, 0.1, -0.05, 0.16],
  [1.6, 0.71, 0.45, 0.5, -0.35, 0.16, -0.1, 0.05], [2, 0.7, 0.45, 0.47, -0.55, -0.2, 0.12, 0], [2.3, 0.7, 0.44, 0.42, -0.85, 0.5, 0.75, 0], [2.68, 0.68, 0.55, 0.36, -1.26, 0, 0, 0], [3.16, 0.68, 0.56, 0.36, -1.24, 0, 0, 0],
  [3.36, 0.68, 0.6, 0.2, -1.3, 0, 0, 0], [3.52, 0.68, 0.655, 0.035, -1.38, 0, 0, 0], [3.56, 0.3, 0.6, 0.03, -1.1, 0.4, -0.9, 0], [4, 0.72, 0.34, 0.27, -0.92, 0.25, -1.12, 0], [4.16, 0.74, 0.33, 0.28, -0.95, 0.2, -1.2, 0], [4.55, 1.3, 0.16, 0.55, -0.9, 0.1, -1.3, 0], [5, 1.3, 0.16, 0.55, -0.9, 0.1, -1.3, 0],
]
const TALL = WIDE.map(([t, x, y, s, ...r]) => [t, t > 3.54 && t < 3.6 ? 0.2 : t > 4.5 ? 1.7 : lerp(0.5, x, t < 0.6 || t > 3.9 ? 0.5 : 0), t < 0.3 ? 0.2 : t < 2.4 ? 0.7 : t < 3.2 ? 0.7 : t < 3.54 ? 0.72 : t < 3.6 ? 0.7 : 0.64, s * (t < 0.3 ? 0.62 : t < 2.4 ? 0.56 : 0.5), ...r])
const DIGITS = [[2, 2, 2, 10], [1, 2, 3, 6], [0, 3, 4, 11], [4, 10, 10, 12]]
const PIPES = '0123456789012'

const HAND = '"Covered By Your Grace"', SERIF = '"Instrument Serif"'
function sheetFront(cv, ticks) {
  cv.width = 724; cv.height = 1024
  const c = cv.getContext('2d'), g = c.createLinearGradient(0, 0, 500, 1024)
  g.addColorStop(0, '#F9F7F0'); g.addColorStop(1, '#E6E2D6'); c.fillStyle = g; c.fillRect(0, 0, 724, 1024)
  c.strokeStyle = 'rgba(34,51,92,.13)'; c.lineWidth = 2; for (let y = 236; y < 1000; y += 62) { c.beginPath(); c.moveTo(0, y); c.lineTo(724, y); c.stroke() }
  c.fillStyle = '#0B1220'; c.font = `italic 84px ${SERIF}`; c.fillText('Before any code', 66, 158)
  c.strokeStyle = '#F2A93B'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(68, 188); c.quadraticCurveTo(300, 172, 560, 186); c.stroke()
  LIST.forEach((l, i) => {
    const y = 330 + i * 134, on = i < ticks
    c.strokeStyle = '#0B1220'; c.lineWidth = 5; c.beginPath(); c.moveTo(70, y - 42); c.lineTo(113, y - 45); c.lineTo(116, y - 1); c.lineTo(72, y + 1); c.closePath(); c.stroke()
    if (on) { c.strokeStyle = '#D97F12'; c.lineWidth = 12; c.beginPath(); c.moveTo(74, y - 26); c.lineTo(92, y - 6); c.lineTo(136, y - 66); c.stroke() }
    c.fillStyle = '#0B1220'; c.font = `56px ${HAND}`; c.fillText(l, 152, y)
  })
  c.fillStyle = '#5b6785'; c.font = `44px ${HAND}`; c.fillText('Then, and only then, start.', 70, 912)
  return cv
}
function sheetBack() {
  const cv = document.createElement('canvas'); cv.width = 724; cv.height = 1024
  const c = cv.getContext('2d'), g = c.createLinearGradient(0, 0, 724, 1024)
  g.addColorStop(0, '#FFC25E'); g.addColorStop(1, '#EE9E2A'); c.fillStyle = g; c.fillRect(0, 0, 724, 1024)
  c.strokeStyle = 'rgba(156,75,38,.55)'; c.lineWidth = 10; c.strokeRect(5, 5, 714, 1014)
  c.save(); c.translate(362, 800); c.scale(-0.1, 0.1); c.translate(-2117, -2162); mark.forEach(([, d], i) => { c.fillStyle = i ? '#9C4B26' : '#0B1220'; c.fill(new Path2D(d)) }); c.restore()
  return cv
}

export function initNight(el, { reduced, world, lenis }) {
  const $ = (s) => el.querySelector(s), $$ = (s) => [...el.querySelectorAll(s)]
  const open = $('.n-open'), steps = $$('.n-step').map((e) => ({ e, kids: [...e.children].filter((c) => !c.matches('.time')) })), endEl = $('.n-end'), count = $('#count'), clock = $('.n-clock'), lights = $('.n-lights'), ctx = lights.getContext('2d'), cv = $('.n-paper')
  const cols = DIGITS.map((_, i) => { const s = document.createElement('span'); s.innerHTML = `<i>${[...PIPES].map((d) => `<b>${d}</b>`).join('')}</i>`; clock.append(s); if (i === 1) clock.insertAdjacentHTML('beforeend', '<u>:</u>'); return s.firstChild })
  const note = document.createElement('canvas')
  let W = 0, H = 0, D = 1, ticks = 0, paper = null, KEY = WIDE, boost = 0, px = 0, py = 0, lastT = 0, run = 0, speed = 0
  const ready = document.fonts ? Promise.all([document.fonts.load(`56px ${HAND}`), document.fonts.load(`italic 84px ${SERIF}`)]).catch(() => {}) : Promise.resolve()

  if (reduced) {
    // No scrubbing: four still pictures of the same sheet, beside the four steps.
    el.classList.add('flat')
    ready.then(() => {
      const c = document.createElement('canvas'), p = createPaper(c, sheetFront(note, 4), sheetBack())
      if (!p) return
      p.resize(900, 900, 1)
      const one = [1, 1, 1, 1, 1, 1], pose = [{ folds: [0, 0, 0, 0, 0, 0], s: 0.6, rx: 0, ry: -0.16, rz: -0.07, curl: 0.2 }, { folds: [1, 1, 0.55, 0.35, 0, 0], s: 0.56, rx: -0.4, ry: 0.2, rz: -0.1, curl: 0 }, { folds: one, s: 0.62, rx: -1.15, ry: 0, rz: 0, curl: 0 }, { folds: one, s: 0.6, rx: -0.92, ry: 0.25, rz: -1.12, curl: 0 }]
      steps.forEach((s, i) => { p.draw({ x: 0.5, y: 0.5, alpha: 1, ...pose[i] }, 3); const im = new Image(); im.alt = ''; im.src = c.toDataURL('image/webp', 0.9); im.className = 'n-still'; s.e.append(im) })
    })
    $('#ship').onclick = $('#rollback').onclick = () => lenis.scrollTo(el)
    return { measure() {}, update() {} }
  }
  ready.then(() => { paper = createPaper(cv, sheetFront(note, 0), sheetBack()); if (paper && W) paper.resize(W, H, D) })

  const glow = document.createElement('canvas'); glow.width = glow.height = 64
  { const c = glow.getContext('2d'), g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,246,220,1)'); g.addColorStop(0.16, 'rgba(255,214,130,.95)'); g.addColorStop(0.4, 'rgba(242,169,59,.32)'); g.addColorStop(1, 'rgba(242,169,59,0)'); c.fillStyle = g; c.fillRect(0, 0, 64, 64) }

  const measure = () => {
    if (W === innerWidth && H === innerHeight) return
    W = innerWidth; H = innerHeight; D = Math.min(devicePixelRatio || 1, 1.5); KEY = W < 900 ? TALL : WIDE
    lights.width = W * D; lights.height = H * D; paper?.resize(W, H, D)
  }
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { px = e.clientX / innerWidth - 0.5; py = e.clientY / innerHeight - 0.5 } }, { passive: true })
  let tx = 0, ty = 0

  const pose = (t) => { let i = 0; while (i < KEY.length - 2 && t > KEY[i + 1][0]) i++; const a = KEY[i], b = KEY[i + 1], f = ss((t - a[0]) / (b[0] - a[0])); return a.map((v, n) => lerp(v, b[n], f)) }
  const HZ = 0.716
  // 144 tests as 72 pairs of runway lights on the water. Nearest first, all the way to the far shore.
  function runway(T, time, dt) {
    ctx.setTransform(D, 0, 0, D, 0, 0); ctx.clearRect(0, 0, W, H)
    const a = ss((T - 1.42) / 0.2) * (1 - ss((T - 3.5) / 0.2))
    if (a > 0) {
      const vx = W * (W < 900 ? 0.5 : 0.68), hy = H * HZ, lit = clamp((T - 1.52) / 0.8) * TESTS, rush = ss((T - 3.12) / 0.3)
      speed = lerp(speed, rush * 9 + boost * 5, 0.12); run += speed * dt
      const dz = 0.17, off = run % dz, wide = Math.min(W * 0.42, H * 0.34)
      ctx.globalCompositeOperation = 'lighter'
      for (let j = 71; j >= 0; j--) {
        const z = 0.92 + j * dz - off
        if (z < 0.55) continue
        const y = hy + (H * 0.285) / z, x = wide / z, chase = Math.max(0, 1 - Math.abs(((time * (1 + clamp(T - 2.5) * 1.5)) % 1) * 90 - 8 - j) / 7) * ss((T - 2.35) / 0.2)
        for (let k = 0; k < 2; k++) {
          const n = j * 2 + k, on = clamp(lit - n), X = vx + (k ? x : -x), r = (on ? 34 : 9) / z ** 0.8 * (1 + chase * 0.9)
          ctx.globalAlpha = a * (on ? 0.62 + chase * 0.38 : 0.28) * Math.min(1, 1.6 / z ** 0.35)
          if (speed > 0.4) { const z2 = z + speed * 0.05, x2 = vx + (k ? wide : -wide) / z2, y2 = hy + (H * 0.285) / z2; ctx.strokeStyle = '#FFD27A'; ctx.lineWidth = 5 / z; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(X, y); ctx.lineTo(x2, y2); ctx.stroke() }
          ctx.drawImage(glow, X - r, y - r, r * 2, r * 2)
          if (on) { ctx.globalAlpha *= 0.42; ctx.drawImage(glow, X - r * 0.32, y, r * 0.64, r * 3.4) }
        }
      }
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1
    }
    return a
  }
  // At dawn the plane's trail is the graph: it starts jumpy and settles flat.
  function trail(T, P, time) {
    const a = ss((T - 3.66) / 0.25) * (1 - ss((T - 4.18) / 0.16))
    if (a <= 0) return
    const hx = P[1] * W, hy = P[2] * H + H * 0.012, L = W < 900 ? W * 0.9 : Math.min(W * 0.3, hx - W * 0.45), x0 = hx - L, noisy = 1 - ss((T - 3.75) / 0.4)
    if (L < 30) return
    ctx.beginPath()
    for (let i = 0; i <= 160; i++) { const u = i / 160, x = x0 + L * u, j = Math.sin(u * 61) * Math.sin(u * 23 + 1) * 46 * (1 - ss((u - 0.05) / 0.42)) * (0.35 + noisy); ctx.lineTo(x, hy + j + Math.sin(u * 9 + time) * 1.6 + (1 - u) * 26) }
    const g = ctx.createLinearGradient(x0, 0, hx, 0); g.addColorStop(0, 'rgba(255,241,207,0)'); g.addColorStop(0.3, 'rgba(255,241,207,.9)'); g.addColorStop(1, 'rgba(255,210,122,.95)')
    ctx.strokeStyle = g; ctx.globalAlpha = a; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.stroke(); ctx.globalAlpha = 1
  }

  function update(p, time) {
    if (reduced) return
    const dt = Math.min(0.05, Math.max(0, time - lastT)); lastT = time
    const raw = clamp(p / PAN) * 4.15, n = Math.min(N - 1, Math.floor(raw)), k = clamp((p - PAN) / (1 - PAN)), T = raw + k * 0.85
    // words
    const o = ss((T - 0.24) / 0.28); open.style.opacity = 1 - o; open.style.transform = `translateY(${-o * 90}px)`; open.style.visibility = o < 1 ? 'visible' : 'hidden'
    steps.forEach(({ e, kids }, i) => {
      const t = T - i - 1, on = t > -0.52 && t < (i === 3 ? 0.4 : 0.6)
      e.style.visibility = on ? 'visible' : 'hidden'
      if (on) kids.forEach((c, j) => { const q = ss((t + 0.5 - j * 0.035) / 0.2), z = i === 3 ? ss((k - 0.02) / 0.22) : ss((t - 0.28 - j * 0.015) / 0.13); c.style.opacity = q * (1 - z); c.style.transform = `translateY(${((1 - q) * 54 - z * 54).toFixed(1)}px)` })
    })
    // the clock rolls through the night
    clock.style.opacity = ss((T - 0.48) / 0.2) * (1 - ss((k - 0.02) / 0.22)); clock.classList.toggle('gold', T > 3.7)
    cols.forEach((c, i) => { const s = clamp(Math.floor(T - 1), 0, 3), nx = Math.min(3, s + 1), f = s === nx ? 0 : ss((T - 1 - s - 0.38 - (3 - i) * 0.025) / 0.2), v = DIGITS[i]; c.style.transform = `translateY(${(-lerp(v[s], v[nx], f) / PIPES.length * 100).toFixed(3)}%)` })
    const c = Math.round(clamp((T - 1.52) / 0.8) * TESTS); if (count.textContent !== String(c)) count.textContent = c
    // outside
    const hf = ss((raw - n - 0.36) / 0.4); world.hour = lerp(HOURS[n], HOURS[n + 1], hf); if (raw >= N) world.hour = HOURS[N]
    world.cx = 1.1 + Math.min(4, raw) * 0.62; world.dim = lerp(0.16, 0.36, clamp(T)) * (1 - ss((T - 3.5) / 0.4) * 0.75) * (1 - k); world.wd = 0
    const e = ss((k - 0.4) / 0.3); endEl.style.opacity = e; endEl.style.transform = `translateY(${(1 - e) * 70}px) scale(${0.94 + e * 0.06})`; endEl.style.visibility = e ? 'visible' : 'hidden'
    // paper
    const P = pose(T)
    runway(T, time, dt); trail(T, P, time)
    if (!paper) return
    const tk = Math.round(clamp((T - 0.86) / 0.4) * 4 - 0.2); if (tk !== ticks) { ticks = tk; paper.skin(0, sheetFront(note, ticks)) }
    tx += (px - tx) * 0.06; ty += (py - ty) * 0.06
    const F = (a, b) => ss((T - a) / (b - a)), nerve = ss((T - 2.6) / 0.4) * (1 - ss((T - 3.2) / 0.1)), idle = 1 - ss((T - 0.5) / 0.4)
    const gust = clamp(Math.abs(lenis.velocity || 0) / 60)
    paper.draw({
      x: P[1] + Math.sin(time * 0.7) * 0.012 * idle + Math.sin(time * 31) * 0.0011 * nerve, y: P[2] + Math.sin(time * 0.9) * 0.011 + Math.cos(time * 37) * 0.0012 * nerve, s: P[3],
      rx: P[4] + ty * 0.25 + Math.sin(time * 0.6) * 0.16 * idle, ry: P[5] + tx * 0.5 + Math.sin(time * 0.5) * 0.3 * idle, rz: P[6] + Math.sin(time * 0.45) * 0.1 * idle, roll: T > 2.4 ? Math.sin(time * 1.1) * 0.05 + (T > 3.55 ? (1 - ss((T - 3.55) / 0.6)) * -0.7 : 0) : 0,
      curl: P[7] * (1 + gust * 1.6), folds: [F(1.44, 1.62), F(1.53, 1.71), F(1.68, 1.86), F(1.77, 1.95), F(1.98, 2.24), F(1.94, 2.2)],
      alpha: 1 - ss((Math.abs(T - 3.54) < 0.03 ? 1 : 0)), water: T > 2.3 && T < 3.53 ? HZ + 0.02 : 0, light: T > 3.6 ? [1.16, 0.98, 0.8] : [1.05, 1.01, 0.95],
    }, time)
  }
  const io3 = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2)
  const at = (p) => el.getBoundingClientRect().top + scrollY + (el.offsetHeight - innerHeight) * p
  $('#ship').onclick = () => { const o = { b: 1 }; gsap.to(o, { b: 0, duration: 1.8, onUpdate: () => (boost = o.b) }); lenis.scrollTo(at((4.05 / 4.15) * PAN), { duration: 4.4, easing: io3 }) }
  $('#rollback').onclick = () => lenis.scrollTo(at((1.12 / 4.15) * PAN), { duration: 3, easing: io3 })
  return { measure, update }
}

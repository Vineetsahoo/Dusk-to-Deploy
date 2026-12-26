// One change, one night. The scroll walks sideways along the lake; near things pass faster than far ones,
// the pulse runs along the water, and at dawn the window opens until the morning is all there is.
import { gsap } from 'gsap'
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ss = (x) => { x = clamp(x); return x * x * (3 - 2 * x) }, lerp = (a, b, t) => a + (b - a) * t
const HOURS = [20.95, 21.07, 22.5, 23.67, 30.25], N = 4, PAN = 0.8

export function initNight(el, { reduced, world, lenis }) {
  const $ = (s) => el.querySelector(s), $$ = (s) => [...el.querySelectorAll(s)]
  const track = $('.n-track'), scenes = $$('.n-scene'), cv = $('.n-pulse'), ctx = cv.getContext('2d'), frameEl = $('.frame'), endEl = $('.n-end'), count = $('#count'), ship = $('#ship'), checks = $$('.note li'), toast = $('.toast'), copy4 = $('.s4 .n-copy'), quiet = $('.quiet'), rings = $('.ship svg')
  const layers = scenes.flatMap((s, i) => [...s.querySelectorAll('[data-d]')].map((e) => ({ e, i, d: +e.dataset.d })))
  const lights = $$('.tower i')
  // Windows light in a scattered but fixed order.
  const order = lights.map((l, i) => [l, (Math.sin(i * 91.7) * 43758.5) % 1]).sort((a, b) => a[1] - b[1]).map((x) => x[0])
  let W = 0, H = 0, D = 1, lit = -1, fr = null, boost = 0
  const measure = () => {
    W = innerWidth; H = innerHeight; D = Math.min(devicePixelRatio || 1, 1.5)
    cv.width = W * D; cv.height = H * D
    if (reduced) return
    const t = frameEl.style.transform; frameEl.style.transform = 'none'
    fr = { w: frameEl.offsetWidth, h: frameEl.offsetHeight }
    const r = frameEl.getBoundingClientRect(), s = scenes[4].getBoundingClientRect(), st = $('.n-stage').getBoundingClientRect()
    fr.x = r.left - s.left + fr.w / 2; fr.y = r.top - st.top + fr.h / 2
    frameEl.style.transform = t
  }
  if (reduced) { el.classList.add('flat'); lights.forEach((l) => l.classList.add('on')); checks.forEach((c) => c.classList.add('on')) }

  // Heartbeat: flat, then one spike, then recovery. u runs 0..1 over a beat.
  const beat = (u) => (u < 0.1 ? 0 : u < 0.2 ? Math.sin((u - 0.1) * 31.4) * 0.13 : u < 0.3 ? 0 : u < 0.335 ? -(u - 0.3) * 5 : u < 0.4 ? -0.17 + (u - 0.335) * 18 : u < 0.47 ? 1 - (u - 0.4) * 19.5 : u < 0.52 ? -0.36 + (u - 0.47) * 7.2 : u < 0.62 ? 0 : u < 0.78 ? Math.sin((u - 0.62) * 19.6) * 0.22 : 0)
  const nerve = (q) => (q < 0.6 ? 0.18 : q < 1.7 ? lerp(0.18, 0.4, q - 0.6) : q < 2.6 ? lerp(0.45, 1, (q - 1.7) / 0.8) : q < 3.2 ? 1 : lerp(1, 0.05, clamp((q - 3.2) / 0.5)))
  // Beats per stretch of shore, summed up front so the rhythm speeds up without smearing.
  const PH = [0]; for (let i = 1; i <= 700; i++) PH.push(PH[i - 1] + 0.01 * lerp(4.6, 11.5, clamp(nerve(i / 100 - 1.5))))
  const phase = (q) => { const f = clamp((q + 1.5) * 100, 0, 699), i = Math.floor(f); return lerp(PH[i], PH[i + 1], f - i) * Math.min(1, W / 1300) }
  function pulse(pos, fade, time) {
    ctx.setTransform(D, 0, 0, D, 0, 0); ctx.clearRect(0, 0, W, H)
    if (fade <= 0) return
    const base = H * 0.86, head = W * lerp(0.2, 0.74, clamp(pos / N)), amp = Math.min(H * 0.17, 170)
    const px = (x) => { const q = pos + (x - head) / W, a = clamp(nerve(q) + boost, 0, 1.2), s = phase(q) + time * 0.22; return base - beat(((s % 1) + 1) % 1) * amp * a - Math.sin(x * 0.02 + time * 1.4) * 2.2 }
    ctx.beginPath()
    for (let x = -4; x <= head; x += 2) ctx.lineTo(x, px(x))
    const g = ctx.createLinearGradient(0, 0, head, 0); g.addColorStop(0, 'rgba(242,169,59,0)'); g.addColorStop(0.35, 'rgba(242,169,59,.55)'); g.addColorStop(1, '#FFD27A')
    ctx.globalAlpha = fade; ctx.strokeStyle = g; ctx.lineJoin = 'round'
    ctx.lineWidth = 9; ctx.globalAlpha = fade * 0.16; ctx.stroke(); ctx.lineWidth = 2.6; ctx.globalAlpha = fade; ctx.stroke()
    // the change itself: a paper boat with a lamp in it
    const y = px(head) * 0.25 + base * 0.75, tilt = Math.sin(time * 1.3) * 0.05 + (px(head) - px(head - 12)) * 0.006, k = W < 900 ? 0.72 : 1
    const gl = ctx.createRadialGradient(head + 34, y - 12, 0, head + 34, y - 12, 130 * k); gl.addColorStop(0, 'rgba(255,205,115,.5)'); gl.addColorStop(0.3, 'rgba(255,195,100,.2)'); gl.addColorStop(0.62, 'rgba(255,190,90,.05)'); gl.addColorStop(1, 'rgba(255,190,90,0)')
    ctx.fillStyle = gl; ctx.fillRect(head - 120, y - 150, 310, 290)
    ctx.save(); ctx.translate(head + 34 * k, y); ctx.rotate(tilt); ctx.scale(k, k)
    const tri = (c, ...p) => { ctx.fillStyle = c; ctx.beginPath(); p.forEach(([a, b]) => ctx.lineTo(a, b)); ctx.fill() }
    tri('#FFF1CF', [0, -58], [-24, -8], [0, -8]); tri('#F2C988', [0, -58], [24, -8], [0, -8]); tri('#EDEBE4', [-52, -20], [0, -4], [0, 16], [-32, 16]); tri('#C9BFA9', [52, -20], [0, -4], [0, 16], [32, 16])
    ctx.restore(); ctx.globalAlpha = 1
  }

  function update(p, time) {
    if (reduced) return
    const raw = clamp(p / PAN) * N, n = Math.min(N - 1, Math.floor(raw)), pos = n + ss((raw - n - 0.16) / 0.68), k = clamp((p - 0.84) / 0.15), kk = k * k * (3 - 2 * k)
    track.style.transform = `translate3d(${-pos * W}px,0,0)`
    for (const { e, i, d } of layers) { const o = i - pos; if (Math.abs(o) < 1.7) e.style.translate = `${(o * d * W).toFixed(1)}px 0` }
    scenes.forEach((s, i) => { s.style.visibility = Math.abs(i - pos) < 1.25 ? 'visible' : 'hidden' })
    const q = clamp((raw - 0.56) / 0.42) // checklist fills while it is in view
    checks.forEach((c, i) => c.classList.toggle('on', q > 0.1 + i * 0.27))
    toast.classList.toggle('in', pos > 0.62)
    const c = Math.round(clamp((raw - 1.25) / 0.72) * 144)
    if (c !== lit) { lit = c; order.forEach((l, i) => l.classList.toggle('on', i < c)); count.textContent = c }
    rings.style.transform = `scale(${1 + Math.sin(time * 5) * 0.025 * clamp(1 - Math.abs(pos - 3))})`
    // outside
    world.hour = lerp(HOURS[n], HOURS[n + 1], pos - n); world.cx = 1.1 + pos * 0.62; world.dim = lerp(0.16, 0.34, clamp(pos)) * (1 - kk)
    // the window
    const s = lerp(1, Math.max(W / fr.w, H / fr.h) * 1.25, kk ** 1.4), ox = (4 - pos) * W, x = lerp(fr.x, W / 2, kk) + ox * 1.12, y = lerp(fr.y, H / 2, kk)
    frameEl.style.transform = `translate(${x - fr.x - ox}px,${y - fr.y}px) scale(${s})`; frameEl.style.opacity = 1 - clamp((k - 0.5) * 3)
    world.wd = clamp((pos - 3.25) / 0.7) * (1 - clamp((k - 0.88) / 0.12)); world.win = [(x - W / 2) / H, 1 - y / H, (fr.w * s) / 2 / H, (fr.h * s) / 2 / H]
    const out = clamp(1 - k * 3.2)
    copy4.style.opacity = out; copy4.style.transform = `translateX(${-k * 260}px)`; quiet.style.opacity = out; quiet.style.transform = `translate(${-k * 160}px,${k * 240}px)`
    const e = ss((k - 0.6) / 0.35); endEl.style.opacity = e; endEl.style.transform = `translateY(${(1 - e) * 70}px) scale(${0.94 + e * 0.06})`; endEl.style.visibility = e ? 'visible' : 'hidden'
    pulse(pos, clamp(1 - k * 2.5) * clamp(p * 40 + 0.4), time)
  }
  const io3 = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2)
  const at = (p) => el.getBoundingClientRect().top + scrollY + (el.offsetHeight - innerHeight) * p
  ship.onclick = () => {
    if (reduced) return
    const o = { b: 0.4 }; gsap.to(o, { b: 0, duration: 1.6, onUpdate: () => (boost = o.b) })
    gsap.fromTo($$('.ship circle'), { scale: 0.4, opacity: 1, transformOrigin: '50% 50%' }, { scale: 1, opacity: (i) => 0.8 - i * 0.17, duration: 1.1, stagger: 0.08, ease: 'expo.out' })
    lenis.scrollTo(at(1), { duration: 4.2, easing: io3 })
  }
  $('#rollback').onclick = () => lenis.scrollTo(reduced ? el : at(0.2), { duration: 1.8, easing: io3 })
  return { measure, update }
}

// A conference badge on a real lanyard: a rope of points with a heavy card on the end. Drag it, throw it, click to flip.
import { gsap } from 'gsap'

export function initBadge(el, reduced) {
  const card = el.querySelector('.badge'), band = el.querySelectorAll('.band path'), btn = el.querySelector('.b-flip')
  let flipped = false
  const flip = () => { flipped = !flipped; card.classList.toggle('flip', flipped); btn.setAttribute('aria-pressed', flipped) }
  btn.onclick = flip
  if (reduced) { el.classList.add('static'); return }
  const N = 8
  let P = [], seg, H, ax, visible = false, grab = null, moved = 0
  function reset() {
    const w = el.clientWidth
    H = card.offsetHeight
    ax = w / 2
    seg = Math.max(18, (el.clientHeight - H - 30) / N)
    P = Array.from({ length: N + 2 }, (_, i) => ({ x: ax + i * 9, y: i <= N ? i * seg : N * seg + H, px: ax + i * 9 - 5, py: i <= N ? i * seg : N * seg + H }))
  }
  function step() {
    for (let i = 1; i < P.length; i++) {
      const p = P[i], vx = (p.x - p.px) * 0.986, vy = (p.y - p.py) * 0.986
      p.px = p.x; p.py = p.y
      p.x += vx; p.y += vy + 0.62
    }
    if (grab) { const p = P[N + 1]; p.x += (grab.x - p.x) * 0.35; p.y += (grab.y - p.y) * 0.35 }
    for (let k = 0; k < 14; k++) {
      P[0].x = ax; P[0].y = -20
      for (let i = 0; i < P.length - 1; i++) {
        const a = P[i], b = P[i + 1], L = i === N ? H : seg, dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1
        const wa = i === 0 ? 0 : i === N ? 0.75 : 0.5, wb = 1 - wa, e = (d - L) / d
        a.x += dx * e * wa; a.y += dy * e * wa
        b.x -= dx * e * wb; b.y -= dy * e * wb
      }
    }
  }
  function draw() {
    const a = P[N], b = P[N + 1], r = Math.atan2(b.x - a.x, b.y - a.y)
    card.style.transform = `translate(${a.x.toFixed(1)}px,${a.y.toFixed(1)}px) translateX(-50%) rotate(${(-r).toFixed(4)}rad)`
    let d = `M${P[0].x} ${P[0].y}`
    for (let i = 1; i < N; i++) d += `Q${P[i].x.toFixed(1)} ${P[i].y.toFixed(1)} ${((P[i].x + P[i + 1].x) / 2).toFixed(1)} ${((P[i].y + P[i + 1].y) / 2).toFixed(1)}`
    d += `L${a.x.toFixed(1)} ${a.y.toFixed(1)}`
    band.forEach((p) => p.setAttribute('d', d))
  }
  let acc = 0
  gsap.ticker.add((t, dt) => {
    if (!visible) return
    acc = Math.min(acc + dt, 50)
    while (acc > 8) { step(); acc -= 8 }
    draw()
  })
  const at = (e) => { const r = el.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top } }
  card.addEventListener('pointerdown', (e) => {
    moved = 0
    if (e.pointerType !== 'mouse' || e.button) return
    const p = at(e), b = P[N + 1]
    grab = { x: b.x, y: b.y, ox: b.x - p.x, oy: b.y - p.y }
    card.setPointerCapture(e.pointerId)
  })
  card.addEventListener('pointermove', (e) => {
    const p = at(e)
    if (grab) { moved += Math.abs(e.movementX) + Math.abs(e.movementY); grab.x = p.x + grab.ox; grab.y = p.y + grab.oy }
    else if (e.pointerType === 'mouse') P[N + 1].px -= Math.max(-2, Math.min(2, e.movementX * 0.05))
  })
  for (const ev of ['pointerup', 'pointercancel']) card.addEventListener(ev, () => { grab = null })
  card.addEventListener('click', () => moved < 8 && flip())
  new ResizeObserver(reset).observe(el)
  reset()
  let first = true
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    if (visible && first) { first = false; reset(); P.forEach((p, i) => { if (i) { p.x = ax + i * 34; p.y *= 0.35; p.px = p.x; p.py = p.y } }) }
  }, { threshold: 0.15 }).observe(el)
}

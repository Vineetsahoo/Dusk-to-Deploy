// The polaroid: it develops as you scroll, turns over on a click, can be thrown, and its scribbles never sit still.
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Hand-drawn line boil: three slightly different tracings of each line, swapped a few times a second.
function boil(path, amount) {
  const n = Math.max(8, Math.round(path.getTotalLength() / 9)), L = path.getTotalLength(), pts = Array.from({ length: n + 1 }, (_, i) => path.getPointAtLength((i / n) * L))
  return [0, 1, 2].map((k) => {
    const q = pts.map((p, i) => [p.x + Math.sin(i * 1.9 + k * 2.4) * amount, p.y + Math.cos(i * 2.3 + k * 1.7) * amount])
    let d = `M${q[0].map((v) => v.toFixed(1))}`
    for (let i = 1; i < q.length - 1; i++) d += `Q${q[i].map((v) => v.toFixed(1))} ${((q[i][0] + q[i + 1][0]) / 2).toFixed(1)} ${((q[i][1] + q[i + 1][1]) / 2).toFixed(1)}`
    return d + `L${q.at(-1).map((v) => v.toFixed(1))}`
  })
}
const burst = (seed) => { const p = []; for (let i = 0; i < 24; i++) { const r = i % 2 ? 34 + Math.sin(i * 3.1 + seed) * 5 : 78 + Math.sin(i * 2.2 + seed * 2) * 19, a = (i / 24) * Math.PI * 2; p.push(`${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`) } return `M${p.join('L')}Z` }

export function initAbout(el, { reduced, lenis }) {
  const $ = (s) => el.querySelector(s), $$ = (s) => [...el.querySelectorAll(s)]
  const flip = $('.p-flip'), pola = $('.pola'), toon = $('.toon'), star = $('.burst path'), lines = $$('.ink path'), ring = $('.orbit g')
  let moved = 0
  flip.addEventListener('click', () => { if (moved < 8) flip.setAttribute('aria-pressed', flip.getAttribute('aria-pressed') !== 'true') })
  star.setAttribute('d', burst(0))
  if (reduced) return
  const forms = lines.map((p) => boil(p, 1.5)), stars = [0, 0.5, 1].map(burst)
  lines.forEach((p) => p.setAttribute('pathLength', 1))

  // Pick things up. The photo springs home; the sticker stays where it lands.
  const drag = (node, target, { home, touch }) => {
    let g = null
    const at = { x: 0, y: 0, vx: 0 }
    const rx = gsap.quickTo(target, 'rotation', { duration: 0.5, ease: 'power3.out' })
    node.addEventListener('pointerdown', (e) => { moved = 0; if (e.button || (!touch && e.pointerType !== 'mouse')) return; g = { x: e.clientX - at.x, y: e.clientY - at.y }; node.setPointerCapture(e.pointerId); gsap.killTweensOf(target, 'x,y'); gsap.to(target, { scale: 1.05, duration: 0.2 }) })
    node.addEventListener('pointermove', (e) => { if (!g) return; const x = e.clientX - g.x, y = e.clientY - g.y; moved += Math.abs(x - at.x) + Math.abs(y - at.y); at.vx = x - at.x; at.x = x; at.y = y; gsap.set(target, { x, y }); rx(Math.max(-16, Math.min(16, at.vx * 1.4))) })
    const drop = () => { if (!g) return; g = null; rx(0); if (home) { at.x = at.y = 0; gsap.to(target, { x: 0, y: 0, scale: 1, duration: 1.2, ease: 'elastic.out(1,.45)' }) } else gsap.to(target, { scale: 1, duration: 0.35, ease: 'back.out(3)' }) }
    node.addEventListener('pointerup', drop); node.addEventListener('pointercancel', drop)
  }
  drag(flip, pola, { home: true }); drag(toon, toon, { touch: true })

  let on = false, k = 0, spin = 0, next = 0
  new IntersectionObserver(([e]) => (on = e.isIntersecting), { rootMargin: '15% 0px' }).observe(el)
  gsap.ticker.add((t, dt) => {
    if (!on) return
    spin += dt * 0.012 + (lenis.velocity || 0) * 0.16
    ring.setAttribute('transform', `rotate(${spin.toFixed(2)})`)
    if (t < next) return
    next = t + 0.14; k = (k + 1) % 3
    lines.forEach((p, i) => p.setAttribute('d', forms[i][k])); star.setAttribute('d', stars[k])
  })

  const photo = $('.p-f img'), mm = gsap.matchMedia()
  // The picture comes up out of the dark, like the real thing.
  gsap.fromTo(photo, { '--br': 0.16, '--co': 0.5, '--se': 1 }, { '--br': 1, '--co': 1, '--se': 0, ease: 'none', scrollTrigger: { trigger: pola, start: 'top 72%', end: 'bottom 78%', scrub: 0.4 } })
  gsap.fromTo(lines, { strokeDasharray: '1 1.1', strokeDashoffset: 1.02 }, { strokeDashoffset: 0, duration: 0.7, stagger: 0.13, ease: 'power2.inOut', scrollTrigger: { trigger: '.snap', start: 'top 42%' } })
  gsap.from(pola, { y: -260, x: -120, rotation: -34, scale: 1.35, autoAlpha: 0, duration: 0.75, ease: 'power3.in', scrollTrigger: { trigger: '.snap', start: 'top 66%' }, onComplete: () => gsap.fromTo('.snap', { scale: 0.975 }, { scale: 1, duration: 0.7, ease: 'elastic.out(1,.4)' }) })
  gsap.from(toon, { scale: 2, rotation: 40, autoAlpha: 0, duration: 0.5, ease: 'power3.in', delay: 0.95, scrollTrigger: { trigger: '.snap', start: 'top 56%' } })
  gsap.from('.burst', { scale: 0.3, rotation: -120, autoAlpha: 0, duration: 0.9, delay: 0.8, ease: 'back.out(2)', scrollTrigger: { trigger: '.snap', start: 'top 56%' } })
  gsap.from('.about h2', { clipPath: 'inset(-20% 100% -20% 0)', duration: 1, ease: 'power2.inOut', scrollTrigger: { trigger: '.snap', start: 'top 52%' } })
  gsap.from('.hi i', { yPercent: 130, rotation: (i) => [-14, 10, -8, 22][i], scaleY: 1.7, autoAlpha: 0, duration: 1.1, stagger: 0.07, ease: 'elastic.out(1,.6)', scrollTrigger: { trigger: '.hi', start: 'top 80%' } })
  mm.add('(min-width: 900px)', () => { $$('.ab-r > p:not(.hi)').forEach((p, i) => gsap.fromTo(p, { x: 120 + i * 90 }, { x: 0, ease: 'none', scrollTrigger: { trigger: '.ab-r', start: 'top 95%', end: 'top 30%', scrub: 0.5 } })) })
  // Fast scrolling leans the big word over.
  const lean = gsap.quickTo('.hi span', 'skewX', { duration: 0.6, ease: 'power3.out' })
  lenis.on('scroll', ({ velocity }) => on && lean(Math.max(-14, Math.min(14, velocity * -0.35))))
  ScrollTrigger.refresh()
}

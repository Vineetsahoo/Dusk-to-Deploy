// The sundial: a button whose ring turns to the section you are in, and the six-panel day it opens.
import { gsap } from 'gsap'

const WORDS = ['WORK', 'PROCESS', 'ABOUT', 'STACK', 'RECORD', 'CONTACT']
export function initSundial({ lenis, reduced }) {
  const orb = document.querySelector('#orb'), ring = orb.querySelector('.o-ring'), shade = orb.querySelector('.o-shade'), om = document.querySelector('#om'), main = document.querySelector('#main'), top = document.querySelector('.bar')
  const text = WORDS.join('*') + '*', mids = []
  let at = 0
  WORDS.forEach((w) => { mids.push(((at + (w.length - 1) / 2) / text.length) * 360); at += w.length + 1 })
  ring.innerHTML = [...text].map((ch, i) => `<i style="rotate:${((i / text.length) * 360).toFixed(1)}deg"${ch === '*' ? ' class="sep"' : ''} data-c="${ch === '*' ? '•' : ch}"></i>`).join('')
  const letters = [...ring.children]
  let cur = -2, rot = 0
  function section(i) {
    if (i === cur) return
    cur = i
    const target = i < 0 ? 0 : -mids[i]
    rot += ((target - rot + 540) % 360 + 360) % 360 - 180
    gsap.to(ring, { rotate: rot, duration: reduced ? 0 : 1.1, ease: 'back.out(1.5)' })
    let k = 0
    WORDS.forEach((w, n) => { for (let j = 0; j < w.length; j++) letters[k++].classList.toggle('on', n === i); k++ })
    om.querySelectorAll('.om-a').forEach((a, n) => (n === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')))
  }
  const turnShade = gsap.quickTo(shade, 'rotate', { duration: 0.5, ease: 'power2.out' })
  lenis.on('scroll', ({ progress }) => turnShade(-110 + (progress || 0) * 220))

  let open = false
  const panels = om.querySelectorAll('.om-p')
  function set(v, focus = true) {
    if (v === open) return
    open = v
    orb.setAttribute('aria-expanded', v)
    orb.setAttribute('aria-label', v ? 'Close navigation' : 'Open navigation')
    main.inert = top.inert = v
    v ? lenis.stop() : lenis.start()
    const r = orb.getBoundingClientRect(), o = `${r.left + r.width / 2}px ${r.top + r.height / 2}px`, R = Math.hypot(innerWidth, innerHeight)
    gsap.killTweensOf([om, panels])
    if (v) {
      om.style.visibility = 'visible'
      gsap.fromTo(om, { clipPath: `circle(${r.width / 2}px at ${o})` }, { clipPath: `circle(${R}px at ${o})`, duration: reduced ? 0 : 0.85, ease: 'power3.inOut' })
      if (!reduced) gsap.fromTo(panels, { yPercent: 40, scaleY: 1.25 }, { yPercent: 0, scaleY: 1, duration: 0.9, stagger: { each: 0.05, from: 'end' }, ease: 'expo.out', delay: 0.16, clearProps: 'transform' })
      if (focus) setTimeout(() => open && om.querySelector('.om-a').focus({ preventScroll: true }), reduced ? 0 : 420)
    } else gsap.to(om, { clipPath: `circle(0px at ${o})`, duration: reduced ? 0 : 0.5, ease: 'power3.inOut', onComplete: () => (om.style.visibility = 'hidden') })
  }
  orb.onclick = (e) => set(!open, e.detail === 0)
  om.addEventListener('click', (e) => {
    const a = e.target.closest('.om-a')
    if (!a) return
    e.preventDefault()
    set(false)
    lenis.scrollTo(a.hash, { immediate: true, force: true })
    history.replaceState(null, '', a.hash)
  })
  om.addEventListener('pointermove', (e) => { const p = e.target.closest('.om-p'); if (p) { const r = p.getBoundingClientRect(); p.style.setProperty('--mx', e.clientX - r.left + 'px'); p.style.setProperty('--my', e.clientY - r.top + 'px') } })
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) { set(false); orb.focus() } })
  return { section }
}

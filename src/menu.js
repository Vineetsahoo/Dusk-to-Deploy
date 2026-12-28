// The menu. Closed, it is a small sunset: a sun with bands of light round it, the outer one filling as you read down the page.
// Open, the sunset grows across the whole screen, the bands wind shut and cool into night, and six stacked words are left.
import { gsap } from 'gsap'
import { cover } from './covers.js'
import { ICONS } from './route.js'

const TAU = Math.PI * 2, INK = [11, 18, 32], GROUND = [20, 34, 66], TINT = [[200, 101, 31], [140, 62, 42], [242, 169, 59]]
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t
const io = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
const rgb = (a, b = a, t = 0) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], t)))})`
const SUN = 0.46, BAND = [[0.5, 0.61], [0.635, 0.785], [0.835, 0.925]] // the sun and its three bands, as shares of the disc

export function initMenu({ lenis, reduced }) {
  const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)], root = document.documentElement
  const orb = $('#orb'), om = $('#om'), main = $('#main'), bar = $('.bar'), cv = $('.om-arcs', om), c = cv.getContext('2d')
  const list = $('.om-list', om), rows = $$('li', list), links = $$('.om-a', om), eye = $('.om-eye', om), reel = $('.om-reel', om), said = $('.om-said', om), N = links.length
  const items = links.map((a) => a.closest('li'))

  // ---- the button ----
  const arcs = [] // [band, start, sweep] in degrees
  $('svg', orb).innerHTML = `<defs><linearGradient id="o-sun" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#FFD27A"/><stop offset=".55" stop-color="#F2A93B"/><stop offset="1" stop-color="#E08A26"/></linearGradient></defs><circle r="99" fill="${rgb(GROUND)}"/><circle class="rim" r="98.500"/><circle class="track" r="88"/><circle r="${SUN * 100}" fill="url(#o-sun)"/>` + [0, 1, 2].map((b) => { const [r0, r1] = BAND[b]; return `<circle class="arc" r="${(r0 + r1) * 50}" stroke-width="${(r1 - r0) * 100}" stroke="${rgb(TINT[b])}" pathLength="360"/>` }).join('')
  const segs = $$('.arc', orb), pose = { a: 0, b: 0 }
  let free = 0, read = 0, cur = -1, last = ''
  lenis.on('scroll', ({ progress }) => (read = progress || 0))
  function setArcs() {
    const a = pose.a + free * 0.6, b = pose.b - free
    arcs[0] = [0, a, 200]; arcs[1] = [1, b, 236]; arcs[2] = [2, -90, 24 + read * 337]
    const key = `${a.toFixed(1)} ${b.toFixed(1)} ${arcs[2][2].toFixed(1)}`
    if (key === last) return
    last = key
    segs.forEach((e, i) => { const [, s, w] = arcs[i]; e.setAttribute('stroke-dasharray', `${w.toFixed(1)} 360`); e.setAttribute('transform', `rotate(${s.toFixed(1)})`) })
  }
  const point = (i) => gsap.to(pose, { a: i * 60 - 40, b: 60 - i * 60, duration: reduced ? 0 : 1.2, ease: 'back.out(1.6)', overwrite: true })
  orb.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && !reduced) gsap.to(pose, { a: '+=60', b: '-=90', duration: 1.1, ease: 'elastic.out(1,.6)', overwrite: true }) })
  orb.addEventListener('pointerleave', () => !open && point(cur))

  // ---- the words ----
  links.forEach((a) => { const s = $('span', a); s.innerHTML = [...s.textContent].map((ch, j) => `<i data-c="${ch}" style="--n:${j}">${ch}</i>`).join('') })
  let ready = false
  function build() {
    if (ready) return
    ready = true
    $$('img[data-src]', eye).forEach((i) => (i.src = i.dataset.src))
    $('.sc-stack', eye).innerHTML = [0, 1].map((r) => `<div>${[0, 1].map(() => ICONS.slice(r * 6, r * 6 + 6).map((p) => `<svg viewBox="0 0 24 24"><path d="${p}"/></svg>`).join('')).join('')}</div>`).join('')
    $('.sc-record', eye).append(...[0, 1, 2].map((k) => cover(k, 220)))
  }
  const idle = window.requestIdleCallback || ((f) => setTimeout(f, 200))
  document.fonts.ready.then(() => setTimeout(() => idle(build), 2500))

  let open = false, active = 0, vel = 0, sway = 0, mx = 0, notch = 0, lastWheel = 0, painted = '', lastT = 0, moved = false, timer = 0, quiet = false
  const st = { k: 0 }
  function show(i, hot = true) {
    active = clamp(i, 0, N - 1); om.classList.toggle('hot', hot)
    items.forEach((li, n) => li.classList.toggle('on', n === active))
    reel.style.transform = `translateY(${(-100 / N) * active}%)`
    const text = active === cur ? 'You are here' : 'Next stop'
    if (said.textContent !== text) said.textContent = text
    if (hot && open) gsap.to(pose, { a: active * 60, b: -active * 60, duration: reduced ? 0 : 0.9, ease: 'back.out(1.4)', overwrite: true })
  }
  function section(i) {
    if (i === cur) return
    cur = i
    links.forEach((a, n) => (n === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')))
    if (!open) point(i)
  }
  const step = (d) => { show((active + d + N) % N); links[active].focus({ preventScroll: true }) }

  function lock(v) {
    orb.setAttribute('aria-expanded', v); orb.tabIndex = v ? -1 : 0
    main.inert = bar.inert = v
    v ? lenis.stop() : lenis.start()
  }
  function shut() { om.style.visibility = 'hidden'; om.classList.remove('gone', 'in', 'hot'); orb.classList.remove('off'); point(cur) }
  function set(v, a) {
    if (v === open) return
    open = v; gsap.killTweensOf(st); clearTimeout(timer); lock(v)
    if (v) {
      build(); om.classList.remove('gone'); show(Math.max(0, cur), false); vel = sway = 0
      om.style.visibility = 'visible'; orb.classList.add('off')
      timer = setTimeout(() => om.classList.add('in'), reduced ? 0 : 540 * (1 - st.k))
      gsap.to(st, { k: 1, duration: reduced ? 0 : 1.15 * (1 - st.k), ease: 'none', onComplete: () => root.classList.add('menu-full') })
      quiet = true; links[active].focus({ preventScroll: true }); quiet = false
      return
    }
    const leave = () => { root.classList.remove('menu-full'); timer = setTimeout(() => om.classList.remove('in'), a && !reduced ? 330 : 0); gsap.to(st, { k: 0, duration: reduced ? 0 : 0.85 * st.k, delay: a && !reduced ? 0.12 : 0, ease: 'none', onComplete: shut }) }
    if (!a) return leave()
    // Everything but the chosen word clears out, the page moves underneath, then the arcs unwind onto it.
    show(links.indexOf(a)); om.classList.add('gone')
    gsap.to(st, { k: 1, duration: reduced ? 0 : Math.max(0.3, (1 - st.k) * 0.6), ease: 'none', onComplete: () => {
      root.classList.remove('menu-full')
      lenis.scrollTo(a.hash, { immediate: true, force: true }); history.replaceState(null, '', a.hash)
      const to = $(a.hash); to.tabIndex = -1; to.focus({ preventScroll: true })
      leave()
    } })
  }
  const back = () => { set(false); orb.focus({ preventScroll: true }) }

  orb.onclick = () => set(!open)
  $('.om-close', om).onclick = back
  $('.om-logo', om).onclick = (e) => { e.preventDefault(); if (!open) return; lenis.scrollTo(0, { immediate: true, force: true }); history.replaceState(null, '', location.pathname); back() }
  list.addEventListener('click', (e) => { const a = e.target.closest('.om-a') || (e.target.closest('.om-eye') && links[active]); if (!a) return; e.preventDefault(); if (open) set(false, a) })
  links.forEach((a, i) => {
    a.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && open) show(i) })
    a.addEventListener('focus', () => { if (!quiet && a.matches(':focus-visible')) show(i) })
  })
  list.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && open) show(Math.max(0, cur), false) })
  // The wheel walks down the words and its speed pulls the stack apart. A finger can slide over them too.
  const pull = (d) => { vel = clamp(vel + d, -26, 26) }
  om.addEventListener('wheel', (e) => {
    e.preventDefault()
    const d = clamp(e.deltaY || e.deltaX, -100, 100), now = e.timeStamp
    if (now - lastWheel > 180) notch = 0
    lastWheel = now; notch += d / 100; pull(d * 0.11)
    if (open && Math.abs(notch) >= 0.95) { step(Math.sign(notch)); notch = 0 }
  }, { passive: false })
  let ty = null
  om.addEventListener('touchstart', (e) => (ty = e.touches[0].clientY), { passive: true })
  om.addEventListener('touchmove', (e) => {
    const t = e.touches[0]; pull((ty - t.clientY) * 0.35); ty = t.clientY
    const i = links.indexOf(document.elementFromPoint(t.clientX, t.clientY)?.closest('.om-a'))
    if (i >= 0 && (i !== active || !om.classList.contains('hot'))) show(i)
  }, { passive: true })
  om.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') mx = e.clientX / innerWidth - 0.5 })
  addEventListener('keydown', (e) => {
    if (!open) return
    if (e.key === 'Escape') back()
    else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); step(1); pull(7) } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); step(-1); pull(-7) }
    else if (e.key === 'Tab') { // keep Tab inside the menu
      const f = $$('a, button', om), i = f.indexOf(document.activeElement), to = e.shiftKey ? (i <= 0 ? f.length - 1 : -1) : i === f.length - 1 ? 0 : -1
      if (to >= 0) { e.preventDefault(); f[to].focus() }
    }
  })

  // ---- the arcs across the screen ----
  function paint(k) {
    const W = innerWidth, H = innerHeight, q = Math.min(devicePixelRatio || 1, 1.5), w = Math.round(W * q), h = Math.round(H * q)
    const key = [w, h, k.toFixed(4), k === 1 ? sway.toFixed(2) + pose.a.toFixed(1) : performance.now()].join()
    if (key === painted) return
    painted = key
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h }
    const r0 = orb.offsetWidth / 2, x = orb.offsetLeft + r0, y = orb.offsetTop + r0, far = Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) / 0.98
    const R = lerp(r0, far, io(clamp(k / 0.66))), wind = io(clamp(k * 1.05)) * 200
    c.setTransform(q, 0, 0, q, 0, 0)
    const ring = ([b, s, sweep], turn, full) => { const [a0, a1] = BAND[b]; c.lineWidth = (a1 - a0) * R; c.beginPath(); const from = ((s + turn) / 360) * TAU; c.arc(x, y, ((a0 + a1) / 2) * R, from, from + (lerp(sweep, 360, full) / 360) * TAU); c.stroke() }
    const calm = clamp((k - 0.86) / 0.14)
    if (calm < 1) {
      c.clearRect(0, 0, W, H)
      const night = io(clamp((k - 0.6) / 0.3)) // the colours cool as the bands close
      c.fillStyle = rgb(GROUND, INK, night); c.beginPath(); c.arc(x, y, R, 0, TAU); c.fill()
      const g = c.createLinearGradient(0, y - SUN * R, 0, y + SUN * R); g.addColorStop(0, rgb([255, 210, 122], TINT[0], night)); g.addColorStop(0.55, rgb(TINT[2], TINT[0], night)); g.addColorStop(1, rgb([224, 138, 38], TINT[1], night))
      c.fillStyle = g; c.beginPath(); c.arc(x, y, SUN * R, 0, TAU); c.fill()
      arcs.forEach((a, i) => { c.strokeStyle = rgb(TINT[a[0]], INK, night); ring(a, wind * (a[0] % 2 ? -1 : 1), io(clamp((k - 0.26 - (2 - i) * 0.06) / 0.44))) })
      const iris = io(clamp((k - 0.56) / 0.34)), edge = BAND[0][0] * R // the sun sets last, closing like an iris
      if (iris > 0) { c.strokeStyle = rgb(INK); c.lineWidth = edge * iris; c.beginPath(); c.arc(x, y, edge * (1 - iris / 2), 0, TAU); c.stroke() }
    }
    if (calm > 0) {
      c.globalAlpha = calm; c.fillStyle = rgb(INK); c.fillRect(0, 0, W, H)
      c.strokeStyle = '#101A2F'; ring([0, pose.a, 118], sway, 0); ring([1, pose.b, 152], -sway, 0); ring([1, pose.b + 214, 44], -sway, 0); ring([2, 150 + pose.a * 0.5, 70], sway, 0)
      c.globalAlpha = 1
    }
  }

  // Runs inside the page's frame. True while the menu covers everything, so the page can rest.
  function update(time) {
    const dt = clamp(time - lastT, 0.001, 0.04); lastT = time
    if (!reduced && !open && Math.abs(lenis.velocity || 0) > 0.05) free = (free + clamp(lenis.velocity, -60, 60) * 0.16) % 3600
    setArcs()
    if (!open && !st.k) return false
    paint(st.k)
    if (!reduced) {
      vel *= Math.exp(-dt * 5.5); sway += vel * dt * 9
      const go = Math.abs(vel) > 0.02 || Math.abs(mx - (rows.mx || 0)) > 0.0005
      if (go || moved) {
        rows.mx = lerp(rows.mx || 0, mx, 1 - Math.exp(-dt * 7)); moved = go
        rows.forEach((li, i) => { const d = i % 2 ? 1 : -1, v = go ? vel : 0; li.style.transform = `translate3d(${(d * (v * (innerWidth < 700 ? 1.6 : 5.5) + rows.mx * 26)).toFixed(2)}px,0,0) skewX(${(-v * 0.75 * d).toFixed(2)}deg)` })
      }
    }
    return st.k === 1 && open
  }
  addEventListener('resize', () => (painted = ''))
  setArcs()
  return { section, update }
}

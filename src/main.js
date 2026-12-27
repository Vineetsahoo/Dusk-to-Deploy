import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'
import mark from './mark.json'
import { caseBack, dial, hands, crystal } from './watch.js'
import { createWorld } from './world.js'
import { runLoader } from './loader.js'
import { initSundial } from './sundial.js'
import { initNight } from './night.js'
import { initRoute } from './route.js'
import { initBadge } from './badge.js'

gsap.registerPlugin(ScrollTrigger, SplitText)
const $ = (s, r = document) => r.querySelector(s)
const $$ = (s, r = document) => [...r.querySelectorAll(s)]
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches
const root = document.documentElement
root.classList.toggle('still', reduced)

const logo = `<svg viewBox="1030 1515 2175 1295" aria-hidden="true"><path d="${mark[0][1]}"/><path class="s" d="${mark[1][1]}"/></svg>`
$('.mark').innerHTML = logo
$('.b-mark').innerHTML = logo

const lenis = new Lenis({ anchors: true, lerp: 0.11 })
lenis.on('scroll', ScrollTrigger.update)
gsap.ticker.add((t) => lenis.raf(t * 1000))
gsap.ticker.lagSmoothing(0)
window.__lenis = lenis

// ---------- hero ----------
const watch = $('#chrono')
watch.insertAdjacentHTML('afterbegin', `<span class="w3">${caseBack(mark)}${dial()}${hands()}${crystal()}</span>`)
const w3 = $('.w3', watch), hand = $('.hand', watch), words = $$('.stage', watch), tests = $('.num', watch)
$('.orbits').innerHTML = `<svg viewBox="-700 -700 1400 1400">${[400, 450, 510, 580, 660].map((r, i) => `<g style="--s:${40 + i * 22}s"><circle r="${r}"/><circle class="moon" cx="${r}" r="${i % 2 ? 3 : 4.5}"/></g>`).join('')}</svg>`
let at = -5 // the sweep starts at Commit
const light = () => { const k = ((at % 12) + 12) % 12; words.forEach((w) => { const i = (+w.dataset.i + 5) % 12; w.classList.toggle('lit', i <= (k + 5) % 12) }) }
const spin = { a: at * 30 }
const turnHand = () => hand.setAttribute('transform', `rotate(${spin.a.toFixed(2)})`)
turnHand(); light()
let heroOn = true, busy = false
const beat = () => {
  if (!heroOn || busy) return
  at++
  gsap.to(spin, { a: at * 30, duration: 0.7, ease: 'elastic.out(1,.55)', onUpdate: turnHand, overwrite: true })
  light()
}
function lap() {
  if (busy) return
  busy = true
  const start = Math.ceil((at + 5) / 12) * 12 - 5, from = at
  gsap.timeline({ onComplete: () => { busy = false; at = start + 9; light() } })
    .to(spin, { a: (start + 9) * 30, duration: reduced ? 0 : 2.1, ease: 'power3.inOut', overwrite: true, onUpdate() { turnHand(); at = Math.floor(spin.a / 30); light() } }, 0)
    .fromTo({ v: 0 }, { v: 0 }, { v: 144, duration: reduced ? 0 : 2.1, ease: 'power3.inOut', onUpdate() { tests.textContent = Math.round(this.targets()[0].v) } }, 0)
    .fromTo(w3, { scale: 1 }, { scale: 1.035, duration: 0.14, yoyo: true, repeat: 1, ease: 'power2.out' }, reduced ? 0 : 1.85)
}
$('button', watch).onclick = lap
if (!reduced) setInterval(beat, 1500)
new IntersectionObserver(([e]) => (heroOn = e.isIntersecting)).observe($('#top'))

if (fine && !reduced) {
  const rx = gsap.quickTo(w3, 'rotationX', { duration: 0.9, ease: 'power3.out' }), ry = gsap.quickTo(w3, 'rotationY', { duration: 0.9, ease: 'power3.out' })
  $('#top').addEventListener('pointermove', (e) => { ry((e.clientX / innerWidth - 0.6) * 26); rx((0.5 - e.clientY / innerHeight) * 22) })
}
// Rotating word
if (!reduced) {
  const reel = $('.reel')
  gsap.timeline({ repeat: -1, delay: 3 }).to(reel, { yPercent: -20, duration: 0.6, ease: 'back.inOut(1.4)', delay: 1.6 }).to(reel, { yPercent: -40, duration: 0.6, ease: 'back.inOut(1.4)', delay: 1.6 }).to(reel, { yPercent: -60, duration: 0.6, ease: 'back.inOut(1.4)', delay: 1.6 }).to(reel, { yPercent: -80, duration: 0.6, ease: 'back.inOut(1.4)', delay: 1.6 })
}

function heroIn() {
  gsap.timeline({ onComplete: () => { $('h1').classList.add('shine'); gsap.set(['.bar .btn', '#orb', 'h1 > span', '.watch', '.tag', '.slot', '.intro', '.h-copy .actions'], { clearProps: 'all' }) } })
    .from('h1 > span', { y: 90, autoAlpha: 0, duration: 1, stagger: 0.09, ease: 'expo.out' }, 0.1)
    .fromTo(watch, { scale: 0.82, rotate: -24, autoAlpha: 0 }, { scale: 1, rotate: 0, autoAlpha: 1, duration: 1.3, ease: 'expo.out' }, 0.1)
    .from('.orbits', { scale: 0.5, autoAlpha: 0, duration: 1.8, ease: 'expo.out' }, 0.1)
    .from(['.slot', '.intro', '.h-copy .actions'], { y: 40, autoAlpha: 0, duration: 0.9, stagger: 0.09, ease: 'expo.out' }, 0.3)
    .from('.tag', { y: -70, rotate: 40, autoAlpha: 0, duration: 1.4, ease: 'elastic.out(1,.5)' }, 0.8)
    .fromTo(['.bar .btn', '#orb'], { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'back.out(1.8)' }, 0.6)
    .add(lap, 0.7)
}
const loader = $('#loader')
const ready = Promise.race([Promise.all([document.fonts.ready, document.fonts.load('700 20px "Space Grotesk Variable"').catch(() => {}), document.fonts.load('italic 20px "Instrument Serif"').catch(() => {})]), new Promise((r) => setTimeout(r, 2000))])
if (reduced || location.hash.length > 1 || scrollY > innerHeight * 0.4) { loader.remove(); $('h1').classList.add('shine') }
else {
  lenis.stop()
  // The hero waits behind the meadow; its shaders warm up in the first frames so the reveal stays smooth.
  const mk = $('.mark'); mk.style.visibility = 'hidden'
  gsap.set(['.bar .btn', '#orb'], { autoAlpha: 0 })
  runLoader(loader, { ready, logo, target: $('.mark svg'), onWarm: () => (W.on = true), onReveal: () => { W.on = true; heroIn(); setTimeout(() => lenis.start(), 500) }, onLand: () => { mk.style.visibility = ''; gsap.fromTo('.mark svg', { scale: 1.14 }, { scale: 1, duration: 0.5, ease: 'back.out(3)', clearProps: 'all' }) } })
}

// ---------- everything tied to scroll ----------
const mm = gsap.matchMedia()
mm.add('(prefers-reduced-motion: no-preference)', () => {
  gsap.to('.h-watch', { yPercent: 16, ease: 'none', scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: true } })
  gsap.to('.h-copy', { yPercent: -14, ease: 'none', scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: true } })
  // Section titles: each word tips up into place.
  document.fonts.ready.then(() => $$('.head h2, .about h2, .earned h2, .contact h2, .more h3').forEach((h) => {
    const s = new SplitText(h, { type: 'words', mask: 'words', wordsClass: 'wd' })
    gsap.from(s.words, { yPercent: 110, rotate: 7, duration: 1, stagger: 0.07, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 86%' }, onComplete: () => s.revert() })
  }))
  // Papers slide up out of each folder as it arrives, and the pocket leans open.
  $$('.folder').forEach((f) => {
    const papers = $$('.paper', f)
    gsap.timeline({ scrollTrigger: { trigger: f, start: 'top 78%', end: 'top 14%', scrub: 0.6 } })
      .from(papers, { yPercent: 95, rotate: 0, stagger: 0.12, duration: 0.7, ease: 'power2.out' }, 0)
      .fromTo($('.pocket', f), { rotationX: 0 }, { rotationX: -15, duration: 1, ease: 'none' }, 0)
  })
  gsap.from('.mini', { y: 90, rotate: (i) => [-6, 3, 7][i], autoAlpha: 0, stagger: 0.09, duration: 0.9, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.more ul', start: 'top 85%' } })
  // About: the sentence lights word by word.
  const say = new SplitText('.say', { type: 'words', aria: 'none' })
  gsap.fromTo(say.words, { opacity: 0.45 }, { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: '.say', start: 'top 82%', end: 'bottom 48%', scrub: true } })
  // The medal drops in on its ribbon and settles; the pins turn face up as each row arrives.
  gsap.from('.hang', { yPercent: -70, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.award', start: 'top 60%' } })
  gsap.fromTo('.hang', { rotate: 13 }, { rotate: 0, duration: 3.2, ease: 'elastic.out(1,.28)', scrollTrigger: { trigger: '.award', start: 'top 60%' } })
  $$('.earned li').forEach((li) => gsap.timeline({ scrollTrigger: { trigger: li, start: 'top 90%' } }).from($('.pin', li), { rotationY: -160, scale: 0.6, autoAlpha: 0, duration: 1.1, ease: 'back.out(1.5)', transformPerspective: 600 }).from($('div', li), { x: 30, autoAlpha: 0, duration: 0.7, ease: 'expo.out' }, 0.12))
  gsap.from('.yaml dl > div', { x: -24, autoAlpha: 0, stagger: 0.08, duration: 0.6, ease: 'expo.out', scrollTrigger: { trigger: '.yaml', start: 'top 85%' } })
})
mm.add('(prefers-reduced-motion: no-preference)', () => {
  $$('.folder').forEach((f, i, all) => {
    const next = all[i + 1]
    if (next) gsap.to($('.back', f), { '--dim': 0.5, scale: 0.955, ease: 'none', scrollTrigger: { trigger: next, start: 'top 90%', end: 'top 12%', scrub: true } })
  })
})
// Folders pin under the header. One taller than the screen pins once its last line has been seen instead.
const seat = () => { const fs = $$('.folder'), h = Math.max(...fs.map((f) => f.offsetHeight)); $('.folders').style.setProperty('--seat', Math.min(innerWidth < 900 ? 64 : 78, innerHeight - h - 12) + 'px') }
if (!reduced) { seat(); new ResizeObserver(seat).observe($('.folders')); addEventListener('resize', seat) }
// A tab jumps to its own file. Sticky boxes report where they are stuck, so measure from the list instead.
$$('.tab').forEach((t, i) => t.addEventListener('click', (e) => {
  e.preventDefault(); e.stopPropagation()
  const fs = $$('.folder'), list = $('.folders'), gap = parseFloat(getComputedStyle(fs[0]).marginBottom) || 0
  let y = list.getBoundingClientRect().top + scrollY - (Number.isFinite(parseFloat(getComputedStyle(fs[0]).top)) ? parseFloat(getComputedStyle(fs[0]).top) : 90)
  for (let k = 0; k < i; k++) y += fs[k].offsetHeight + gap
  lenis.scrollTo(y, { duration: 1.1 })
}))

// ---------- the scenes ----------
initBadge($('.lanyard'), reduced)
const world = createWorld($('#world'), reduced), W = world.s
window.__world = W
if ($('#loader')) setTimeout(() => { if ($('.ld-boot')) W.on = false }, 120)
const pro = $('#process'), stackEl = $('#stack'), recEl = $('#record')
initRoute(stackEl, { reduced })
const night = initNight(pro, { reduced, world: W, lenis })
$$('.d-cap').forEach((c) => { c.innerHTML = c.textContent.split(' ').map((w) => `<span>${w}</span>`).join(' ') })
const caps = $$('.day').map((d) => ({ d, words: $$('.d-cap span', d), clock: $('.d-clock b', d), name: $('.d-clock span', d), cap: $('.d-cap', d), birds: $('.birds', d) }))
const bands = $$('.words span'), wordsEl = $('.words')
const clamp = (v) => Math.min(1, Math.max(0, v))

// The hour outside is a function of where you are on the page. [y, hour, dim, camera, side pines, zoom]
let stops = [], box = {}
function measure() {
  const H = innerHeight, Y = scrollY
  const b = (el) => { const r = el.getBoundingClientRect(); return { t: r.top + Y, h: r.height } }
  box = { pro: b(pro), stack: b(stackEl), rec: b(recEl), words: b(wordsEl), days: caps.map((c) => b(c.d)) }
  const wk = b($('#work')), ab = b($('#about')), ct = b($('#contact')), [d1, d2] = box.days, end = (x) => x.t + Math.max(1, x.h - H)
  stops = [
    [0, 19.75, 0, 0, 0, 1], [wk.t - H * 0.3, 20.3, 0.12, 0.35, 0.2, 1.06], [wk.t + H * 0.1, 20.7, 0.62, 0.5, 0.25, 1.06], [end(wk), 20.85, 0.62, 0.9, 0.25, 1.06],
    [box.pro.t, 20.95, 0.16, 1.1, 0.12, 1], [end(box.pro), 30.25, 0, 3.6, 0.1, 1.04],
    [ab.t + H * 0.05, 30.7, 0.56, 3.8, 0.1, 1.04], [end(ab), 31.3, 0.56, 4, 0.05, 1],
    [d1.t, 32.1, 0.04, 4.1, 0, 1], [end(d1), 35.4, 0, 4.5, 0.3, 1.16],
    [box.stack.t, 36, 0.74, 4.7, 0.3, 1.1], [end(box.stack), 38.6, 0.74, 5.6, 0.3, 1.1],
    [d2.t, 39.7, 0, 5.7, 0, 1], [end(d2), 41.7, 0, 6.1, 0.28, 1.14],
    [box.rec.t, 42.2, 0.5, 6.2, 0.18, 1.06], [end(box.rec), 43, 0.5, 6.7, 0.05, 1],
    [ct.t, 45, 0.3, 7, 0, 1], [ct.t + ct.h, 45.4, 0.3, 7.1, 0, 1],
  ].sort((a, b) => a[0] - b[0])
  night.measure()
}
ScrollTrigger.addEventListener('refresh', measure)
new ResizeObserver(measure).observe($('#main'))
addEventListener('resize', () => { world.resize(); measure() })
if (fine && !reduced) addEventListener('pointermove', (e) => gsap.to(W, { px: e.clientX / innerWidth - 0.5, py: 0.5 - e.clientY / innerHeight, duration: 1.2, ease: 'power2.out', overwrite: 'auto' }), { passive: true })
const PART = [[5, 'Night'], [8, 'Sunrise'], [11.5, 'Morning'], [13.5, 'Midday'], [16, 'Afternoon'], [18, 'Golden hour'], [20, 'Dusk'], [24, 'Night']]
const within = (b, y) => y > b.t - innerHeight && y < b.t + b.h
let tick = 0, drift = 0, lastScroll = scrollY
function frame(time) {
  const y = scrollY, H = innerHeight
  let i = 0
  while (i < stops.length - 2 && y > stops[i + 1][0]) i++
  const a = stops[i], b = stops[i + 1]
  if (!a) return
  const f = clamp((y - a[0]) / Math.max(1, b[0] - a[0])), v = a.map((x, n) => x + (b[n] - x) * f)
  W.hour = v[1]; W.dim = v[2]; W.cx = v[3]; W.out = v[4]; W.zoom = v[5]; W.wd = 0
  const prog = (b) => clamp((y - b.t) / Math.max(1, b.h - H))
  if (within(box.pro, y)) night.update(prog(box.pro), time)
  caps.forEach((c, k) => {
    const bx = box.days[k]
    if (!within(bx, y)) return
    const p = (y - bx.t + H * 0.55) / (bx.h - H * 0.45), h = W.hour % 24
    if (!reduced) { c.words.forEach((w, n) => { const q = clamp(p * 3.4 - 0.35 - n * 0.14); w.style.opacity = q; w.style.transform = `translateY(${(1 - q) * 46}px) rotate(${(1 - q) * 5}deg)` }); c.cap.style.transform = `translateY(${(0.5 - p) * 130}px)`; if (c.birds) c.birds.style.transform = `translate(${p * 34 - 12}vw, ${-p * 90}px)` }
    c.clock.textContent = `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.floor((h % 1) * 60)).padStart(2, '0')}`
    c.name.textContent = PART.find(([e]) => h < e)[1]
  })
  if (!reduced && within(box.words, y)) {
    drift += (y - lastScroll) * 0.55 + 0.6
    const w = bands[0].offsetWidth / 4
    bands[0].style.transform = `translateX(${-(((drift % w) + w) % w)}px)`; bands[1].style.transform = `translateX(${(((drift % w) + w) % w) - w}px)`
  }
  // Standing still, the water only needs half the frames.
  const still = Math.abs(y - lastScroll) < 0.5
  lastScroll = y; tick++
  if (!still || tick % 2) world.draw(time)
}
measure()
gsap.ticker.add(frame)

// ---------- navigation ----------
const dialNav = initSundial({ lenis, reduced })
const ids = ['work', 'process', 'about', 'stack', 'record', 'contact'], bar = $('.bar')
const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && dialNav.section(ids.indexOf(e.target.id))), { rootMargin: '-48% 0px -50% 0px' })
const tone = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) bar.dataset.tone = e.target.dataset.tone }), { rootMargin: '-40px 0px -94% 0px' })
$$('main > section').forEach((s) => { io.observe(s); tone.observe(s) })
let lastY = 0
lenis.on('scroll', ({ scroll }) => { if (Math.abs(scroll - lastY) < 6) return; bar.classList.toggle('away', scroll > lastY && scroll > 200 && !bar.contains(document.activeElement)); lastY = scroll })
bar.addEventListener('focusin', () => bar.classList.remove('away'))

// ---------- small touches ----------
if (fine && !reduced) {
  $$('[data-magnet]').forEach((b) => {
    const x = gsap.quickTo(b, 'x', { duration: 0.7, ease: 'elastic.out(1,.5)' }), y = gsap.quickTo(b, 'y', { duration: 0.7, ease: 'elastic.out(1,.5)' })
    b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.28); y((e.clientY - r.top - r.height / 2) * 0.35) })
    b.addEventListener('pointerleave', () => { x(0); y(0) })
  })
  // The closing question gains weight under the pointer.
  const ch = $('.contact h2')
  const near = (e) => { const s = ch._c; if (s) for (const c of s) { const r = c.getBoundingClientRect(), d = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2); c.style.fontWeight = Math.round(700 - Math.min(1, d / 320) * 320) } }
  ch.addEventListener('pointerenter', () => { if (!ch._c && !ch.querySelector('.wd')) ch._c = new SplitText(ch, { type: 'words,chars' }).chars.filter((c) => !c.closest('em')) })
  ch.addEventListener('pointermove', near)
  addEventListener('pointerdown', (e) => {
    const s = document.createElement('span')
    s.className = 'spark'
    s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px`
    s.innerHTML = Array.from({ length: 8 }, (_, i) => `<i style="rotate:${i * 45}deg"><b></b></i>`).join('')
    document.body.append(s)
    gsap.fromTo($$('b', s), { y: -8, scaleY: 1 }, { y: -30, scaleY: 0, duration: 0.45, ease: 'power3.out', onComplete: () => s.remove() })
  })
}

// ---------- contact ----------
const ist = () => ($('#ist').textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }).format(new Date()))
ist()
setInterval(ist, 20000)
const copy = $('#copy')
copy.onclick = async () => {
  try { await navigator.clipboard.writeText('vineetsahoo3@gmail.com'); copy.textContent = 'Copied' } catch { getSelection().selectAllChildren($('.mail a')); copy.textContent = 'Press Ctrl+C' }
  setTimeout(() => (copy.textContent = 'Copy address'), 2000)
}
document.fonts.ready.then(() => ScrollTrigger.refresh())
// Fetch the project pictures as soon as the page itself is done, so a jump never lands on an empty card.
const warmImages = () => $$('img[loading=lazy]').forEach((i) => { i.loading = 'eager'; i.decode().catch(() => {}) })
document.readyState === 'complete' ? warmImages() : addEventListener('load', warmImages, { once: true })
// Opens offline once installed or visited.
if (import.meta.env.PROD && 'serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}))

// A short night in a meadow: a small monitor boots, its logo grows off the screen and flies up into the nav bar.
import { gsap } from 'gsap'

let seed = 11
const r = (a = 1, b = 0) => { seed = (seed * 16807) % 2147483647; return b + (seed / 2147483647) * (a - b) }
const pick = (a) => a[Math.floor(r(a.length))]

function canvas(cls, w, h, D = 1) {
  const c = document.createElement('canvas'), x = c.getContext('2d')
  c.className = cls; c.width = Math.ceil(w * D); c.height = Math.ceil(h * D); x.scale(D, D)
  return [c, x]
}
/** One tapered blade of grass, rooted at x,y. */
function blade(x, bx, by, h, lean, w, fill) {
  x.fillStyle = fill; x.beginPath(); x.moveTo(bx - w, by)
  x.quadraticCurveTo(bx - w * 0.4 + lean * 0.25, by - h * 0.6, bx + lean, by - h)
  x.quadraticCurveTo(bx + w + lean * 0.3, by - h * 0.5, bx + w, by); x.fill()
}
/** Chunky pixel clouds: a pile of circles, lit from above. */
function clouds(x, w, h, side) {
  const puffs = []
  for (let i = 0; i < 15; i++) { const t = i / 14, px = side < 0 ? w * t * 0.98 : w * (1 - t * 0.98); if (t < 0.93) puffs.push([px, h * (0.6 + r(0.3)), h * (0.42 * (1 - t) ** 0.8 * r(1.1, 0.6) + 0.06)]) }
  for (let i = 0; i < w; i++) {
    let top = -1
    for (let j = 0; j < h; j++) {
      if (!puffs.some(([a, b, c]) => (i - a) ** 2 + ((j - b) * 1.25) ** 2 < c * c) && !(top >= 0 && j > h * 0.7)) { if (top >= 0 && j < h * 0.7) top = -1; continue }
      if (top < 0) top = j
      const d = (j - top) / h + ((i + j) % 2) * 0.035
      x.fillStyle = d < 0.05 ? '#a98a9c' : d < 0.14 ? '#7b6583' : d < 0.3 ? '#544b70' : '#3a3a5c'
      x.globalAlpha = Math.min(1, (h - j) / (h * 0.3)); x.fillRect(i, j, 1, 1)
    }
  }
}
const daisy = (x, y, s, c = '#F4F1E8') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0Q2 14 0 30" stroke="#3a4664" stroke-width="1.600" fill="none"/>${[...Array(8)].map((_, i) => `<ellipse cy="-5" rx="2.300" ry="4.600" fill="${c}" transform="rotate(${i * 45})"/>`).join('')}<circle r="2.900" fill="${c === '#F2A93B' ? '#9C4B26' : '#F2A93B'}"/></g>`
const lavender = (x, y, h, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0V${-h}" stroke="#46527a" stroke-width="2"/>${[...Array(9)].map((_, i) => `<ellipse cx="${i % 2 ? 3.4 : -3.4}" cy="${-h + i * h * 0.062}" rx="${2.6 + i * 0.25}" ry="4.400" fill="${i % 3 ? '#7C74D8' : '#A79DF0'}" transform="rotate(${i % 2 ? 28 : -28} 0 ${-h + i * h * 0.062})"/>`).join('')}</g>`

const leaf = (d, a, b, k) => `<svg viewBox="0 0 400 800" preserveAspectRatio="none"><defs><linearGradient id="lf${k}" x1="0" y1="1" x2=".6" y2="0"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><path fill="url(#lf${k})" d="${d}"/></svg>`

function setPiece(logo) {
  let back = '', front = ''
  back += lavender(36, 176, 92, -9) + lavender(48, 178, 112, -2) + lavender(60, 178, 84, 7) + lavender(258, 178, 58, 9)
  for (let i = 0; i < 24; i++) { const l = i % 2, x = l ? r(74, 6) : r(306, 236); front += daisy(x, r(178, 150), r(0.95, 0.5), pick(['#F4F1E8', '#F4F1E8', '#F2A93B', '#FFD27A', '#9CC6F5', '#D9683B'])) }
  front += daisy(222, 160, 1.45) + daisy(248, 150, 1.25) + daisy(88, 170, 1.1)
  return `<svg class="ld-set" viewBox="0 0 320 190"><defs><radialGradient id="ldg"><stop offset="0" stop-color="#FFC56B" stop-opacity=".5"/><stop offset="1" stop-color="#F2A93B" stop-opacity="0"/></radialGradient></defs><ellipse class="ld-glow" cx="152" cy="112" rx="215" ry="128" fill="url(#ldg)"/>${back}
    <path fill="#1b2350" d="M224 50L250 62V152L224 172Z"/><path fill="#262f66" d="M92 50L112 40H238L250 62L224 50Z"/>
    <rect x="78" y="48" width="148" height="126" rx="11" fill="#3d4a90"/><rect x="78" y="48" width="148" height="5" rx="2.500" fill="#7f92dc"/>
    <rect x="89" y="60" width="126" height="90" rx="9" fill="#1a2148"/><rect class="ld-scr" x="95" y="66" width="114" height="78" rx="6" fill="#FFD27A"/>
    <g class="ld-boot"><text x="106" y="101">LOADING</text><rect x="106" y="110" width="80" height="12" fill="none" stroke="#0B1220" stroke-width="2.500"/><g class="ld-steps">${[...Array(9)].map((_, i) => `<rect x="${109 + i * 8.3}" y="113" width="6.600" height="6" fill="#0B1220"/>`).join('')}</g></g>
    <g class="ld-mini" transform="translate(117 85) scale(.0322)"><g transform="translate(-1030 -1515)">${logo}</g></g>
    <path fill="#fff" opacity=".13" d="M99 66H142L112 144H95V72Z"/><circle cx="208" cy="162" r="3.500" fill="#F2A93B"/><path stroke="#232b5e" stroke-width="3" stroke-linecap="round" d="M92 162H124"/>${front}</svg>`
}

export function runLoader(el, { ready, onReveal, onWarm, onLand, logo, target }) {
  const W = innerWidth, H = innerHeight, D = Math.min(devicePixelRatio || 1, 2), tall = W < H * 0.8
  const inner = logo.replace(/^<svg[^>]*>|<\/svg>$/g, '')
  el.innerHTML = `<div class="ld-sky"></div><div class="ld-far"></div>
    <p class="ld-w"><small>Portfolio</small><b><span>${[...'GOING'].map((c) => `<i>${c}</i>`).join('')}</span> <span>${[...'LIVE'].map((c) => `<i>${c}</i>`).join('')}</span></b></p>
    <div class="ld-hill"></div>
    <div class="ld-fg"><div class="lf a">${leaf('M90 800C100 520 190 260 385 50C300 300 215 560 190 800Z', '#070b16', '#333d5e', 1)}</div><div class="lf b">${leaf('M20 800C10 470 40 240 130 20C190 260 190 540 150 800Z', '#060a13', '#232c49', 2)}</div><div class="lf c">${leaf('M330 800C315 540 215 300 15 100C130 330 205 570 228 800Z', '#070b16', '#3b4364', 3)}</div><div class="lf d">${leaf('M390 800C400 480 330 200 170 10C200 270 230 560 250 800Z', '#060a13', '#232c49', 4)}</div></div>
    <div class="ld-cur"></div><svg class="ld-fly" viewBox="1030 1515 2175 1295">${inner}</svg>`
  const $ = (s) => el.querySelector(s), all = (s) => [...el.querySelectorAll(s)]

  // Sky: dots, four-point sparkles and a thin moon.
  const [stars, sx] = canvas('', W, H * 0.75, D)
  for (let i = 0; i < W / 11; i++) { sx.globalAlpha = r(0.9, 0.25); sx.fillStyle = r() > 0.8 ? '#FFD27A' : '#fff'; sx.beginPath(); sx.arc(r(W), r(H * 0.6), r(1.3, 0.4), 0, 7); sx.fill() }
  $('.ld-sky').append(stars)
  const spark = 'M10 0Q10.600 9.400 20 10Q10.600 10.600 10 20Q9.400 10.600 0 10Q9.400 9.400 10 0Z'
  $('.ld-sky').insertAdjacentHTML('beforeend', `<svg class="ld-moon" viewBox="0 0 60 60"><path fill="#F4F1E8" d="M34 3A27 27 0 1 0 57 38A24 24 0 1 1 34 3Z"/></svg>${[[13, 7], [21, 26], [36, 9], [64, 12], [83, 20], [92, 8], [7, 34], [91, 47], [73, 30]].map(([x, y], i) => `<svg class="ld-sp" style="left:${x}%;top:${y}%;--s:${[16, 11, 15, 18, 12, 14, 12, 13, 9][i]}px;--d:${-i * 0.37}s" viewBox="0 0 20 20"><path fill="#fff" d="${spark}"/></svg>`).join('')}`)
  // Clouds, drawn tiny and scaled up so the pixels show.
  const px = tall ? 5 : 6, cw = Math.round((W * (tall ? 0.46 : 0.31)) / px), ch = Math.round((H * 0.26) / px)
  for (const s of [-1, 1]) { const [c, x] = canvas(s < 0 ? 'cl' : 'cl rt', cw, ch); clouds(x, cw, ch, s); c.style.width = cw * px + 'px'; $('.ld-far').append(c) }

  // The hill, the monitor on its crest, and grass in front of both.
  const hill = $('.ld-hill'), crest = H * 0.775, at = (x) => crest + ((x - W / 2) / W) ** 2 * H * 0.26
  const [ground, gx] = canvas('', W, H, D), g = gx.createLinearGradient(0, crest, 0, H)
  g.addColorStop(0, '#39425f'); g.addColorStop(0.35, '#1c2540'); g.addColorStop(1, '#060a13')
  gx.fillStyle = g; gx.beginPath(); gx.moveTo(0, H); for (let x = 0; x <= W; x += 12) gx.lineTo(x, at(x)); gx.lineTo(W, H); gx.fill()
  const tone = (t) => pick(t < 0.18 ? ['#5a6280', '#465070', '#8a7282', '#39425f'] : t < 0.45 ? ['#323c5c', '#29334f', '#454a69'] : t < 0.75 ? ['#19223a', '#202a46', '#141c31'] : ['#0a1020', '#0e1528', '#070b16'])
  for (let k = 0; k < 26; k++) for (let x = -10; x < W + 10; x += r(tall ? 13 : 17, 6)) { const t = Math.min(1, Math.max(0, (k + r(2.4, -2.4)) / 25)); blade(gx, x, at(x) + 4 + t * H * 0.26, H * (0.018 + t * 0.055) * r(1.3, 0.6), r(9, -9) * (1 + t), 1.3 + t * 1.6, tone(Math.max(0, t + r(0.14, -0.14)))) }
  hill.append(ground); hill.insertAdjacentHTML('beforeend', setPiece(inner))
  const set = $('.ld-set'), sw = Math.min(H * 0.36, W * 0.62); set.style.cssText = `width:${sw}px;left:${W / 2 - sw * 0.5}px;top:${crest - sw * 0.548}px`
  const [near, nx] = canvas('sw', W, H, D)
  for (let x = W / 2 - sw * 0.62; x < W / 2 + sw * 0.62; x += r(5, 2)) blade(nx, x, at(x) + H * 0.045, H * r(0.055, 0.025), r(8, -8), 1.6, tone(r(0.4)))
  for (let i = 0; i < W / 7; i++) { const s = i % 2 ? 1 : -1, e = r() ** 1.7, x = W / 2 + s * (W / 2 - e * W * 0.34), t = 0.5 + r(0.5); blade(nx, x, H * 1.02, H * (0.4 - e * 0.24) * r(1.05, 0.55), -s * r(50, -14), 2.2 + r(3), tone(t)) }
  hill.append(near)

  // Where the logo sits on the monitor, in the middle, and in the nav bar.
  const fly = $('.ld-fly'), bw = Math.min(W * 0.62, H * 0.62, 620), bh = (bw * 1295) / 2175
  fly.style.cssText = `width:${bw}px;left:${W / 2 - bw / 2}px;top:${H * 0.45 - bh / 2}px`
  const to = (n) => { const b = n.getBoundingClientRect(); return { x: b.left + b.width / 2 - W / 2, y: b.top + b.height / 2 - H * 0.45, scale: b.width / bw } }
  const mini = $('.ld-mini'), steps = all('.ld-steps rect'), leaves = all('.lf')

  gsap.set(steps, { opacity: 0 }); gsap.set([mini, fly], { autoAlpha: 0 })
  leaves.forEach((l, i) => gsap.fromTo(l.firstChild, { rotation: -2.4 }, { rotation: 2.4, transformOrigin: '50% 100%', duration: 1.5 + i * 0.22, delay: -i * 0.6, repeat: -1, yoyo: true, ease: 'sine.inOut' }))
  gsap.fromTo(near, { skewX: -0.9 }, { skewX: 0.9, transformOrigin: '50% 100%', duration: 1.5, repeat: -1, yoyo: true, ease: 'sine.inOut' })

  let ok = false
  ready.then(() => (ok = true))
  const stop = () => { for (const e of ['pointerdown', 'keydown', 'wheel', 'touchmove']) removeEventListener(e, skip) }
  const tl = gsap.timeline({ paused: true, onComplete: () => { stop(); gsap.killTweensOf([near, ...leaves.map((l) => l.firstChild)]); el.remove() } })
  const skip = () => { if (tl.time() < 1.2) tl.seek('logo') }
  tl.to('.ld-cur', { autoAlpha: 0, duration: 0.3, ease: 'none' }, 0)
    .fromTo('.ld-w i', { yPercent: 115 }, { yPercent: 0, duration: 0.6, stagger: 0.028, ease: 'back.out(1.25)' }, 0.05)
    .from('.ld-w small', { y: 16, autoAlpha: 0, duration: 0.4, ease: 'expo.out' }, 0.3)
    .fromTo('.ld-far', { scale: 1 }, { scale: 1.05, duration: 2, ease: 'none' }, 0)
    .fromTo(hill, { scale: 1 }, { scale: 1.035, duration: 1.4, ease: 'none', transformOrigin: '50% 78%' }, 0)
    .from('.lf.a, .lf.b', { xPercent: -45, duration: 0.9, ease: 'expo.out' }, 0).from('.lf.c, .lf.d', { xPercent: 45, duration: 0.9, ease: 'expo.out' }, 0)
    .to(steps, { opacity: 1, duration: 0.01, stagger: 0.103 }, 0.25)
    .add(() => { if (!ok) { tl.pause(); ready.then(() => tl.play()) } }, 1.2)
    // The screen changes channel to the logo.
    .addLabel('logo', 1.22)
    .set('.ld-boot', { autoAlpha: 0 }, 'logo').set('.ld-scr', { attr: { fill: '#0B1220' } }, 'logo').to('.ld-glow', { opacity: 0.35, duration: 0.3 }, 'logo').set(mini, { autoAlpha: 1 }, 'logo')
    // It grows off the glass while the grass parts...
    .add(() => { gsap.set(mini, { autoAlpha: 0 }); gsap.fromTo(fly, { ...to(mini), autoAlpha: 1 }, { x: 0, y: 0, scale: 1, duration: 0.5, ease: 'expo.out' }) }, 'logo+=.14')
    .to('.ld-w i', { yPercent: 120, duration: 0.34, stagger: 0.012, ease: 'power3.in' }, 'logo+=.1').to('.ld-w small', { autoAlpha: 0, duration: 0.2 }, 'logo+=.1')
    .to('.lf.a, .lf.b', { xPercent: -130, duration: 0.7, ease: 'power3.in' }, 'logo+=.15').to('.lf.c, .lf.d', { xPercent: 130, duration: 0.7, ease: 'power3.in' }, 'logo+=.15')
    // ...then the meadow drops away and it flies to the nav bar.
    .add(onWarm, 'logo+=.4')
    .addLabel('go', 'logo+=.66')
    .add(() => { el.style.background = 'none'; onReveal() }, 'go')
    .to(hill, { yPercent: 62, duration: 0.6, ease: 'power3.in' }, 'go-=.1').to('.ld-far', { yPercent: 50, autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, 'go-=.05')
    .to('.ld-sky', { opacity: 0, duration: 0.5, ease: 'power1.inOut' }, 'go+=.08')
    .add(() => gsap.to(fly, { ...to(target), duration: 0.68, ease: 'power3.inOut' }), 'go')
    .add(() => { onLand(); fly.remove() }, 'go+=.7')
  for (const e of ['pointerdown', 'keydown', 'wheel', 'touchmove']) addEventListener(e, skip, { passive: true })
  Promise.race([document.fonts.load('20px Anton', 'GOING LIVE').catch(() => {}), new Promise((z) => setTimeout(z, 400))]).then(() => tl.play())
}

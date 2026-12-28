// Six albums around one player. Scrolling slides each sleeve across the platter, leaving its record there; the arm drops and it plays.
// Everything is drawn once and then only moved, so nothing repaints while it spins.
// Scroll speed is felt in the platter; drag the record to scratch it.
import { cover, sleeve, record, shine, strobe } from './covers.js'
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ss = (x) => { x = clamp(x); return x * x * (3 - 2 * x) }, lerp = (a, b, t) => a + (b - a) * t
const RPM = 200 // degrees a second, 33 and a third

// A quiet eight-second loop per record, made here from four chords and some dust. Pitch follows the platter.
const CHORDS = [[0, 4, 7, 11], [9, 12, 16, 19], [5, 9, 12, 16], [7, 11, 14, 17]], KEYS = [0, 3, -2, -5, 5, 1]
export function loop(ctx, k) {
  const sr = 22050, b = ctx.createBuffer(1, sr * 8, sr), d = b.getChannelData(0), TAU = Math.PI * 2
  CHORDS.forEach((ch, bar) => {
    const s0 = bar * 2 * sr
    ch.forEach((n, v) => { const f = 130.81 * 2 ** ((n + KEYS[k]) / 12); for (let i = 0; i < 2 * sr; i++) { const t = i / sr; d[s0 + i] += (Math.sin(TAU * f * t) + 0.35 * Math.sin(TAU * f * 2 * t + 0.4)) * 0.05 * Math.min(1, t * 12) * Math.min(1, (2 - t) * 9) * Math.exp(-t * 0.7) } })
    for (let e = 0; e < 8; e++) { const n = ch[(e * (k % 2 ? 3 : 1) + (e >> 2)) % 4] + 12 + KEYS[k], f = 130.81 * 2 ** (n / 12), s1 = s0 + Math.round((e / 4 + (e % 2 ? 0.035 : 0)) * sr); for (let i = 0; i < 0.6 * sr && s1 + i < d.length; i++) { const t = i / sr; d[s1 + i] += Math.sin(TAU * f * t + Math.sin(TAU * f * 2 * t) * 0.6 * Math.exp(-t * 9)) * 0.1 * Math.exp(-t * 6) * Math.min(1, t * 200) * Math.min(1, (0.6 - t) * 20) } }
  })
  for (let i = 0; i < d.length; i++) d[i] += (Math.random() - 0.5) * 0.008
  for (let c = 0; c < 70; c++) { const i = (Math.random() * (d.length - 40)) | 0, a = 0.04 + Math.random() * 0.1; for (let j = 0; j < 30; j++) d[i + j] += (Math.random() - 0.5) * a * (1 - j / 30) }
  return b
}

export function initRecord(el, { reduced, lenis }) {
  const $ = (q) => el.querySelector(q), $$ = (q) => [...el.querySelectorAll(q)]
  const albums = $$('.album'), notes = $$('.rp-notes li'), rig = $('.rp-rig'), platter = $('.platter'), arm = $('.arm'), bar = $('.rp-bar i'), pitch = $('.pitch i'), snd = $('.rp-snd'), N = albums.length
  if (reduced) el.classList.add('flat')
  let discs = [], ring = null, built = false
  // Drawn when the section is near, one per idle moment, so it never holds up the page.
  const build = async () => {
    if (built) return
    built = true
    await Promise.all(['700 40px "Space Grotesk Variable"', 'italic 40px "Instrument Serif"'].map((f) => document.fonts.load(f))).catch(() => {})
    const px = innerWidth < 900 ? 560 : 760, rest = () => new Promise((r) => (window.requestIdleCallback ? requestIdleCallback(r, { timeout: 200 }) : setTimeout(r, 16)))
    if (!reduced) { ring = strobe(px); platter.append(ring); const s = shine(px); s.className = 'shine'; rig.insertBefore(s, arm) }
    for (let k = 0; k < N; k++) {
      const art = cover(k, 600)
      albums[k].append(sleeve(art, innerWidth < 900 ? 300 : 480))
      if (!reduced) { await rest(); const d = record(k, art, px); d.className = 'disc'; d.setAttribute('aria-hidden', 'true'); rig.insertBefore(d, arm); discs[k] = d; hand(d, k); W = 0 }
      await rest()
    }
  }
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); build() } }, { rootMargin: '250% 0px' }).observe(el)
  if (reduced) { albums.forEach((a) => (a.disabled = true)); return { update() {} } }

  const ang = albums.map((_, i) => i * 37)
  let speed = 0, active = -1, last = 0, hold = null, W = 0, HH = 0, D = 0, A = 0, slots = [], tall = false, peek = 0
  const go = (i) => lenis.scrollTo(el.getBoundingClientRect().top + scrollY + (el.offsetHeight - innerHeight) * ((clamp(i, 0, N - 1) + 0.4) / N), { duration: 1.3 })
  $('.rp-prev').onclick = () => go(active - 1); $('.rp-next').onclick = () => go(active + 1)
  albums.forEach((a, i) => (a.onclick = () => go(i)))

  // Where sleeves sit, by how many turns away they are: [x, y, size]. The one playing is on the left, the next on the right.
  function layout() {
    W = innerWidth; HH = innerHeight; tall = W < 900 && HH > W; D = platter.offsetWidth / 1.06
    if (tall) { A = Math.min(W * 0.27, HH * 0.125); peek = 0.3; const y = -D * 0.6 - A * 0.74; slots = [-3, -2, -1, 0, 1, 2, 3].map((o) => [o * A * 1.42 - A * 0.12, y, o ? 0.86 : 1]) } else {
      const edge = D * 0.87, room = W / 2 - edge - Math.max(16, W * 0.022)
      A = Math.min(room / 2.38, HH * 0.36); peek = 0.4; const s = 0.64, big = A * 0.5, col = big * 2 + A * (0.1 + s * 0.5), dy = A * (s * 0.5 + 0.045), L = edge + (room - A * 2.3) * 0.3
      slots = [[-W * 0.5 - A * 1.4, dy, s], [-L - col - A * 0.32, dy, s], [-L - col - A * 0.32, -dy, s], [-L - big, 0, 1], [L + big, 0, 1], [L + col + peek * A + A * 0.02, -dy, s], [L + col + peek * A + A * 0.02, dy, s], [W * 0.5 + A, dy, s]]
    }
    albums.forEach((a) => (a.style.width = a.style.height = `${A}px`)); discs.forEach((d) => d && (d.style.width = d.style.height = `${D}px`))
  }
  const slot = (o) => { const i = clamp(Math.floor(o) + 3, 0, slots.length - 2), f = o + 3 - i, a = slots[i], b = slots[i + 1]; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), lerp(a[2], b[2], f)] }

  // sound
  let ac = null, gain, src = null, playing = -1, loud = false
  const bufs = []
  const spinUp = (i) => { if (!ac || i === playing) return; playing = i; try { src?.stop() } catch { /* already stopped */ } src = null; if (i < 0) return; src = ac.createBufferSource(); src.buffer = bufs[i] ||= loop(ac, i); src.loop = true; src.connect(gain); src.playbackRate.value = 0.01; src.start() }
  const mute = () => { loud = false; snd.setAttribute('aria-pressed', false); snd.textContent = 'Sound off'; spinUp(-1); ac?.suspend() }
  snd.onclick = async () => {
    if (loud) return mute()
    loud = true
    if (!ac) { ac = new AudioContext(); const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 3200; gain = ac.createGain(); gain.gain.value = 0; gain.connect(f).connect(ac.destination) }
    snd.setAttribute('aria-pressed', true); snd.textContent = 'Sound on'
    await ac.resume()
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden && loud) mute() })

  // Put a hand on the record and scratch it.
  function hand(d, i) {
    let box
    const a = (e) => Math.atan2(e.clientY - box.top - box.height / 2, e.clientX - box.left - box.width / 2) * 57.2958
    d.addEventListener('pointerdown', (e) => { if (e.button || i !== active) return; box = platter.getBoundingClientRect(); hold = { a: a(e), v: 0 }; if (e.pointerType === 'mouse') d.setPointerCapture(e.pointerId) })
    d.addEventListener('pointermove', (e) => { if (!hold || i !== active) return; const n = a(e), q = ((n - hold.a + 540) % 360) - 180; hold.a = n; hold.v += q; ang[i] += q })
    for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) d.addEventListener(ev, () => (hold = null))
  }

  let flatNow = null
  function update(p, time, enter, leave) {
    if (W !== innerWidth || HH !== innerHeight) layout()
    const dt = clamp(time - last, 0.001, 0.05); last = time
    const raw = p * N, i = Math.min(N - 1, Math.floor(raw)), f = raw - i, end = i === N - 1
    // u: 0 while a record plays, 0 to 1 while the next one takes its place
    const u = end ? 0 : clamp((f - 0.66) / 0.34), cur = i + ss((u - 0.22) / 0.78), near = u > 0.62 ? i + 1 : i
    const down = ss((f - (i ? 0.03 : 0.06)) / 0.1) * (1 - (end ? ss((f - 0.94) / 0.06) : ss((f - 0.59) / 0.07))), track = clamp((f - 0.1) / 0.5)
    if (near !== active) { active = near; albums.forEach((a, n) => a.setAttribute('aria-current', n === near)) }
    const vel = clamp(lenis.velocity || 0, -90, 90)
    if (hold) { speed = hold.v / dt; hold.v = 0 } else { speed = lerp(speed, RPM * (0.25 + 0.75 * down) + vel * 14, 1 - Math.exp(-dt * 5)); ang[near] += speed * dt }
    albums.forEach((a, n) => {
      let o = n - cur; if (o > 3.5) o -= N; if (o < -2.5) o += N // the shelf goes round
      const [x, y, s] = slot(o)
      a.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${(Math.sin(n * 2.1) * 2.2 + vel * 0.05).toFixed(2)}deg) scale(${s.toFixed(4)})`
      a.style.zIndex = Math.abs(o) < 1 && u > 0.22 && n === i + 1 ? 30 : 12
      const d = discs[n]
      if (!d) return
      // out: 1 on the platter, 0 tucked in its sleeve
      const out = n === i ? 1 - ss(u / 0.42) : n === i + 1 ? ss((u - 0.42) / 0.42) : 0
      const dx = lerp(x + A * s * peek, 0, out), dy = lerp(y, 0, out), ds = lerp((A * s * 0.93) / D, 1, out)
      d.style.transform = `translate3d(${dx.toFixed(1)}px,${dy.toFixed(1)}px,0) rotate(${ang[n].toFixed(2)}deg) scale(${ds.toFixed(4)})`
      d.style.zIndex = out > 0.5 ? 4 : 11; d.style.pointerEvents = out > 0.9 ? 'auto' : 'none'
    })
    if (ring) ring.style.transform = `rotate(${ang[near].toFixed(2)}deg)`
    const wob = down * Math.sin(ang[near] * 0.01745) * 0.35
    arm.style.transform = `rotate(${(lerp(-6, lerp(15.5, 34, track), down) + wob).toFixed(2)}deg)`
    pitch.style.transform = `translate3d(0,${clamp((speed / RPM - 1) * -12, -44, 44).toFixed(1)}px,0)`
    const on = down > 0.6; if (on !== flatNow) { flatNow = on; el.classList.toggle('playing', on) }
    notes.forEach((l, n) => { const q = clamp(1 - Math.abs(n - cur) * 2.4), v = q ? 'visible' : 'hidden'; if (l.style.visibility !== v) l.style.visibility = v; if (q) { l.style.opacity = q; l.style.transform = `translate3d(${((n - cur) * 110).toFixed(1)}px,0,0)` } })
    bar.style.transform = `scaleX(${p.toFixed(4)})`
    // It rises from lying flat to face you, and leans away on the way out.
    const a = 1 - ss(enter), b = ss(leave)
    rig.style.transform = a + b < 0.001 ? 'none' : `perspective(1500px) rotateX(${(a * 62 + b * 50).toFixed(2)}deg) scale(${(1 - a * 0.2 - b * 0.1).toFixed(3)})`
    if (ac && loud) { spinUp(down > 0.35 && enter > 0.6 && !(leave > 0) ? near : -1); const g = Math.abs(speed) / RPM; gain.gain.setTargetAtTime(down * Math.min(1, g * 1.4) * 0.8, ac.currentTime, 0.04); src?.playbackRate.setTargetAtTime(clamp(g, 0.02, 3), ac.currentTime, 0.03) }
  }
  return { update, away: () => { if (ac && playing >= 0) spinUp(-1) } }
}

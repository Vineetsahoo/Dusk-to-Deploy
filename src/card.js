const $ = (s) => document.querySelector(s)
const say = (t) => { $('#said').textContent = t; setTimeout(() => ($('#said').textContent = ''), 2600) }
const url = 'https://vineetsahoo.vercel.app/'

$('#share').addEventListener('click', async () => {
  try {
    if (navigator.share) await navigator.share({ title: 'Vineet Sahoo', text: 'Full-stack developer and DevOps engineer', url })
    else { await navigator.clipboard.writeText(url); say('Link copied') }
  } catch (e) { if (e.name !== 'AbortError') say(url) }
})

// The QR side shows first. A tap turns the card; screen readers only get the side that is showing.
const card = $('#card'), both = matchMedia('(min-width: 760px)')
const sides = () => { const f = card.classList.contains('flipped'); $('.front').inert = !both.matches && !f; $('.back').inert = !both.matches && f }
const flip = () => { if (both.matches) return; card.classList.toggle('flipped'); sides() }
card.addEventListener('click', flip); $('#flip').addEventListener('click', flip); both.addEventListener('change', sides); sides()

// iPhones save pictures from the share sheet, so the files have to be ready before the tap.
if (/iPhone|iPad/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
  document.querySelectorAll('.save').forEach(async (save) => {
    try {
      const files = [new File([await (await fetch(save.href)).blob()], save.download, { type: 'image/png' })]
      if (navigator.canShare?.({ files })) save.addEventListener('click', (e) => { e.preventDefault(); navigator.share({ files }).catch(() => {}) })
    } catch {}
  })
}

// Keep the screen awake while someone is scanning.
const awake = () => { if (document.visibilityState === 'visible') navigator.wakeLock?.request('screen').catch(() => {}) }
awake(); document.addEventListener('visibilitychange', awake)

if (import.meta.env.PROD && 'serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}))

// The toolkit as the original site's transit map: four lines, fourteen stops, and a dotted way back to the start.
import { gsap } from 'gsap'
import { siReact, siTypescript, siNodedotjs, siMongodb, siFirebase, siGithubactions, siJenkins, siDocker, siTerraform, siAnsible, siKubernetes, siPrometheus, siGrafana } from 'simple-icons'
const LINES = { app: 'App line', data: 'Data line', deliver: 'Delivery line', watch: 'Watch line' }
const T = [
  ['React', 'app', 'Interfaces', 'Mora AI, PassVault, CollabTask', 130, 190, siReact],
  ['TypeScript', 'app', 'Types that catch it early', 'PassVault, CollabTask, Relay', 335, 190, siTypescript],
  ['Node.js', 'app', 'Services', 'Mora AI, PassVault, CollabTask, Relay', 540, 190, siNodedotjs],
  ['MongoDB', 'data', 'Documents', 'Relay', 810, 80, siMongodb],
  ['Firebase', 'data', 'Auth and real-time data', 'the first CollabTask', 1030, 80, siFirebase],
  ['GitHub Actions', 'deliver', 'Pipelines', 'Mora AI, GhostCred', 180, 400, siGithubactions],
  ['Jenkins', 'deliver', 'Build server', 'Mora AI', 425, 400, siJenkins],
  ['Docker', 'deliver', 'Containers', 'Optelos', 670, 400, siDocker],
  ['Terraform', 'deliver', 'Infrastructure as code', '', 880, 400, siTerraform],
  ['Ansible', 'deliver', 'Configuration', 'Optelos', 1080, 400, siAnsible],
  ['Kubernetes', 'deliver', 'Orchestration', 'Mora AI', 1290, 400, siKubernetes],
  ['AWS', 'deliver', 'Cloud', 'Mora AI', 1490, 400, null],
  ['Prometheus', 'watch', 'Metrics', 'Mora AI', 1060, 590, siPrometheus],
  ['Grafana', 'watch', 'Dashboards', '', 800, 590, siGrafana],
]
export const ICONS = T.filter((t) => t[6]).map((t) => t[6].path)
const PATHS = [
  ['data', 'M540 190L632 98Q650 80 676 80H1090'],
  ['watch', 'M1290 400V540Q1290 590 1240 590H740'],
  ['app', 'M130 190H620Q670 190 670 240V400'],
  ['deliver', 'M180 400H1550'],
]
export function initRoute(el, { reduced }) {
  const svg = el.querySelector('.m-in svg'), list = el.querySelector('.m-in ol'), read = el.querySelector('.m-read')
  svg.innerHTML = `<path class="m-loop" d="M740 590H90Q40 590 40 540V240Q40 190 90 190H130"/>${PATHS.map(([l, d]) => `<path class="m-l l-${l}" pathLength="1" d="${d}"/>`).join('')}<text x="250" y="572">What breaks goes back to the start</text>${[['app', 130, 128], ['data', 1108, 87], ['deliver', 180, 338], ['watch', 1318, 545]].map(([l, x, y]) => `<text class="m-tag l-${l}" x="${x - (l === 'app' || l === 'deliver' ? 38 : 0)}" y="${y}">${LINES[l]}</text>`).join('')}`
  list.innerHTML = T.map(([n, l, u, , x, y, ic], i) => `<li class="l-${l}${n === 'Kubernetes' ? ' up' : ''}"${i && T[i - 1][1] === l ? '' : ` data-line="${LINES[l]}"`} style="left:${x / 16}%;top:${y / 6.9}%"><button type="button" aria-pressed="false"><span class="coin">${ic ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ic.path}"/></svg>` : '<b aria-hidden="true">aws</b>'}</span><span class="nm">${n}</span><span class="use">${u}</span></button></li>`).join('')
  const items = [...list.children]
  const show = (i) => {
    items.forEach((it, k) => { it.classList.toggle('on', k === i); it.firstChild.setAttribute('aria-pressed', k === i) })
    const [n, l, u, w] = T[i]
    read.className = `m-read l-${l}`
    read.innerHTML = `<b>${n}</b><em>${u}</em>${w ? `<span>Used in ${w}</span>` : ''}`
  }
  items.forEach((it, i) => { it.firstChild.onclick = () => show(i); it.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && show(i)); it.addEventListener('focusin', () => show(i)) })
  show(7)
  if (reduced) return
  // Drawn once as it arrives, then it stays put.
  const small = innerWidth < 900, coins = items.map((i) => i.querySelector('.coin'))
  if (small) return
  gsap.timeline({ scrollTrigger: { trigger: '.map', start: 'top 72%' } })
    .fromTo(el.querySelectorAll('.m-l'), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.3, stagger: 0.12, ease: 'power2.inOut', clearProps: 'strokeDasharray,strokeDashoffset' })
    .from(coins, { scale: 0.4, opacity: 0, duration: 0.5, stagger: 0.05, ease: 'back.out(1.8)', clearProps: 'all' }, 0.25)
    .from(el.querySelectorAll('.nm'), { opacity: 0, duration: 0.4, stagger: 0.05, clearProps: 'all' }, 0.4)
}

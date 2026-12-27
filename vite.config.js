import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

const root = import.meta.dirname
// Not needed offline: the earlier site, share and install pictures, and alphabets the pages never use.
const skip = /^(New-One|sw\.js)|og\.jpg|icons\/shot-|cyrillic|greek/

const offline = {
  name: 'offline', apply: 'build',
  closeBundle() {
    const dist = resolve(root, 'dist')
    const names = readdirSync(dist, { recursive: true, withFileTypes: true }).filter((f) => f.isFile())
      .map((f) => resolve(f.parentPath, f.name).slice(dist.length + 1).replaceAll('\\', '/')).filter((f) => !skip.test(f)).sort()
    const url = (f) => (f === 'index.html' ? '/' : f === 'card.html' ? '/card' : '/' + f)
    const sw = readFileSync(resolve(root, 'src/sw.js'), 'utf8')
    const hash = createHash('sha256').update(sw)
    names.forEach((f) => hash.update(f).update(readFileSync(resolve(dist, f))))
    const script = (f) => readFileSync(resolve(dist, f), 'utf8').match(/<script type="module"[^>]*src="([^"]+)"/)[1]
    writeFileSync(resolve(dist, 'sw.js'), sw.replace('__VERSION__', 'v-' + hash.digest('hex').slice(0, 12))
      .replace('__FILES__', JSON.stringify(names.map(url))).replace('__SCRIPTS__', JSON.stringify({ '/': script('index.html'), '/card': script('card.html') })))
  },
}

export default defineConfig({ appType: 'mpa', input: { index: resolve(root, 'index.html'), card: resolve(root, 'card.html') }, plugins: [offline] })

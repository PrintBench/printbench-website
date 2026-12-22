// Fails if the built site links to a docs page or heading that no longer exists.
// Run after `npm run build`.
import { readdirSync, readFileSync } from 'node:fs'

const docs = 'https://docs.printbench.app'
const links = new Map()

for (const file of readdirSync('dist', { recursive: true })) {
  if (!file.endsWith('.html')) continue
  const html = readFileSync(`dist/${file}`, 'utf8')
  for (const [, url] of html.matchAll(/href="(https:\/\/docs\.printbench\.app[^"]*)"/g)) {
    if (!links.has(url)) links.set(url, file)
  }
}

if (links.size === 0) throw new Error(`No links to ${docs} found. Has the site been built?`)

const problems = await Promise.all(
  [...links].map(async ([url, file]) => {
    const [page, anchor] = url.split('#')
    try {
      const response = await fetch(page, { signal: AbortSignal.timeout(20_000) })
      if (!response.ok) return `${response.status} ${url} (in ${file})`
      if (anchor && !(await response.text()).includes(`id="${anchor}"`)) return `missing heading ${url} (in ${file})`
    } catch (error) {
      return `${error.message} ${url} (in ${file})`
    }
  }),
)

const failed = problems.filter(Boolean)
if (failed.length) {
  console.error(failed.join('\n'))
  process.exit(1)
}
console.log(`${links.size} docs links OK`)

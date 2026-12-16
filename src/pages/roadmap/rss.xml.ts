import type { APIRoute } from 'astro'
import { getRoadmapGroups } from '../../data/roadmap'

function escapeXml(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

export const GET: APIRoute = async ({ site }) => {
  const roadmap = new URL('/roadmap/', site)
  const groups = await getRoadmapGroups()
  const items = groups.flatMap(({ id, label, entries }) =>
    entries.map(({ id: anchor, data, rendered }) => {
      const link = new URL(`#${anchor}`, roadmap).href
      const status = id === 'shipped' && data.version ? `${label} in ${data.version}` : label
      return `<item>
      <title>${escapeXml(`${status}: ${data.title}`)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="false">${escapeXml(link)}:${id}</guid>
      <category>${label}</category>
      <description>${escapeXml(rendered?.html ?? '')}</description>
    </item>`
    })
  )

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>PrintBench roadmap</title>
    <link>${roadmap}</link>
    <atom:link href="${new URL('rss.xml', roadmap)}" rel="self" type="application/rss+xml" />
    <description>Follow planned work, progress and releases in PrintBench.</description>
    <language>en</language>
    ${items.join('\n    ')}
  </channel>
</rss>`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}

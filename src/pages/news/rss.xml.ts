import type { APIRoute } from 'astro'
import { getNewsPosts } from '../../lib/news'

// Written by hand rather than with @astrojs/rss: one small feed doesn't justify a dependency.

const escapeXml = (value: string) =>
  value.replace(/[<>&'"]/g, (char) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[char]!)

// CDATA cannot contain "]]>", so split any occurrence across two sections.
const cdata = (value: string) => `<![CDATA[${value.replaceAll(']]>', ']]]]><![CDATA[>')}]]>`

// Feed readers show post HTML out of context, so root-relative links must point at the site.
const absoluteLinks = (html: string, site: URL) =>
  html.replace(/(href|src)="(\/[^/"][^"]*)"/g, (_, attr, path) => `${attr}="${new URL(path, site)}"`)

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Set `site` in astro.config.mjs so the feed can use absolute URLs.')

  const posts = await getNewsPosts()
  const feedUrl = new URL('/news/rss.xml', site)
  const newsUrl = new URL('/news/', site)

  const items = posts.map((post) => {
    const url = new URL(`/news/${post.id}/`, site).href
    const html = post.rendered?.html
    return [
      '    <item>',
      `      <title>${escapeXml(post.data.title)}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      `      <pubDate>${post.data.date.toUTCString()}</pubDate>`,
      `      <description>${escapeXml(post.data.description)}</description>`,
      html ? `      <content:encoded>${cdata(absoluteLinks(html, site))}</content:encoded>` : '',
      '    </item>',
    ].filter(Boolean).join('\n')
  })

  const lastBuild = posts[0]?.data.date ?? new Date(0)

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>PrintBench News</title>
    <link>${newsUrl}</link>
    <description>Announcements and decisions from the PrintBench project, explained in plain English.</description>
    <language>en-gb</language>
    <lastBuildDate>${lastBuild.toUTCString()}</lastBuildDate>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
${items.join('\n')}
  </channel>
</rss>
`

  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}

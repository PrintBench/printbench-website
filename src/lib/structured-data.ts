// Schema.org JSON-LD. Only describe what a visitor can see on the site, and never add
// ratings or reviews we don't have.

const repository = 'https://github.com/PrintBench/printbench'

const sameAs = [
  repository,
  'https://www.instagram.com/printbenchapp/',
  'https://www.facebook.com/printbenchapp/',
  'https://www.tiktok.com/@printbenchapp',
  'https://x.com/printbenchapp',
]

const absolute = (path: string, site: URL) => new URL(path, site).href
const organisationId = (site: URL) => absolute('/#organization', site)

const organisation = (site: URL) => ({
  '@type': 'Organization',
  '@id': organisationId(site),
  name: 'PrintBench',
  url: absolute('/', site),
  logo: absolute('/favicon.svg', site),
  sameAs,
})

export function homepageData(site: URL, description: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organisation(site),
      {
        '@type': 'WebSite',
        '@id': absolute('/#website', site),
        name: 'PrintBench',
        url: absolute('/', site),
        publisher: { '@id': organisationId(site) },
      },
      {
        '@type': 'SoftwareApplication',
        name: 'PrintBench',
        url: absolute('/', site),
        description,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Linux (Docker)',
        license: `${repository}/blob/main/LICENSE`,
        offers: { '@type': 'Offer', price: 0, priceCurrency: 'GBP' },
        screenshot: absolute('/screenshots/library.webp', site),
        publisher: { '@id': organisationId(site) },
      },
    ],
  }
}

interface Post {
  path: string
  title: string
  description: string
  published: Date
  modified?: Date
}

export function newsPostData(site: URL, post: Post) {
  const url = absolute(post.path, site)
  const crumbs = [
    ['Home', absolute('/', site)],
    ['News', absolute('/news/', site)],
    [post.title, url],
  ]

  return {
    '@context': 'https://schema.org',
    '@graph': [
      organisation(site),
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.description,
        mainEntityOfPage: url,
        url,
        image: absolute('/og-card.png', site),
        datePublished: post.published.toISOString().slice(0, 10),
        dateModified: (post.modified ?? post.published).toISOString().slice(0, 10),
        author: { '@id': organisationId(site) },
        publisher: { '@id': organisationId(site) },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map(([name, item], index) => ({ '@type': 'ListItem', position: index + 1, name, item })),
      },
    ],
  }
}

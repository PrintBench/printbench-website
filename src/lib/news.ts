import { getCollection } from 'astro:content'

export async function getNewsPosts() {
  const posts = await getCollection('news', ({ data }) => import.meta.env.DEV || !data.draft)
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id, 'en'))
}

// Dates are UTC days or times written in front matter, so format them in UTC: a local
// time zone would shift a post dated 16 December to the 15th for readers west of UTC.
const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export function formatNewsDate(date: Date) {
  return dateFormat.format(date)
}

export function isoDate(date: Date) {
  return date.toISOString().slice(0, 10)
}

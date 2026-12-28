import { getCollection } from 'astro:content'

export async function getGuides() {
  const guides = await getCollection('guides', ({ data }) => import.meta.env.DEV || !data.draft)
  return guides.sort((a, b) => a.data.title.localeCompare(b.data.title))
}

// The header and footer link to /guides/ once there are enough to be worth a visit.
export const showGuidesLink = async () => (await getGuides()).length >= 3

import { getCollection } from 'astro:content'

const statuses = [
  { id: 'in-progress', label: 'In progress' },
  { id: 'planned', label: 'Planned' },
  { id: 'shipped', label: 'Shipped' },
] as const

export async function getRoadmapGroups() {
  const entries = await getCollection('roadmap')
  const versionOrder = new Intl.Collator('en', { numeric: true })

  return statuses.map((status) => {
    const isShipped = status.id === 'shipped'
    const groupEntries = entries.filter((entry) => entry.data.status === status.id)

    groupEntries.sort((a, b) => {
      if (isShipped) {
        const byVersion = versionOrder.compare(b.data.version ?? '', a.data.version ?? '')
        if (byVersion) return byVersion
      }

      return a.data.order - b.data.order || a.id.localeCompare(b.id, 'en')
    })

    return { ...status, entries: groupEntries }
  })
}

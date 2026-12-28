import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const roadmap = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/roadmap' }),
  schema: z.object({
    title: z.string().trim().min(1),
    status: z.enum(['in-progress', 'planned', 'shipped']),
    version: z.string().regex(/^v\d+\.\d+\.\d+$/).optional(),
    order: z.number().int().default(0),
  }),
})

const news = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string().trim().min(1),
    // Shown on the index and used as the page's meta description, so keep it to a sentence or two.
    description: z.string().trim().min(1),
    // A day (2026-12-28), or a UTC time (2026-12-28T17:12:58Z) to order posts from the same day.
    // Only the day is shown on the site; a post without a time counts as midnight.
    date: z.coerce.date(),
    // Set when a published post is changed in a way readers should know about.
    updated: z.coerce.date().optional(),
    // Drafts render in `astro dev` so they can be previewed, but are left out of the built site.
    draft: z.boolean().default(false),
  }),
})

const guides = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string().trim().min(1),
    // Shown on the index and used as the page's meta description.
    description: z.string().trim().min(1),
    author: z.string().trim().min(1),
    date: z.coerce.date(),
    updated: z.coerce.date(),
    // Drafts render in `astro dev` so they can be previewed, but are left out of the built site.
    draft: z.boolean().default(false),
  }),
})

export const collections = { roadmap, news, guides }

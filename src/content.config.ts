import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

const schools = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/schools' }),
  schema: z.object({
    name: z.string(),
    town: z.string(),
    enrollment: z.number().optional(),
    partnerSince: z.number().optional(),
    summary: z.string(),
    order: z.number().default(0),
  }),
});

const stories = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/stories' }),
  schema: z.object({
    title: z.string(),
    name: z.string(),
    role: z.string(),
    quote: z.string(),
    photo: z.string().optional(),
    featured: z.boolean().default(false),
    publishDate: z.coerce.date(),
  }),
});

const impact = defineCollection({
  loader: file('./src/content/impact/stats.json'),
  schema: z.object({
    id: z.string(),
    label: z.string(),
    value: z.string(),
    suffix: z.string().optional(),
    note: z.string().optional(),
  }),
});

export const collections = { schools, stories, impact };

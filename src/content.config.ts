import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    category: z
      .enum(['soil-nutrients', 'pests', 'diseases', 'field-tricks', 'general'])
      .default('soil-nutrients'),
    tags: z.array(z.string()).default([]),
    source: z.string().default('Gemini Deep Research'),
    author: z.string().optional(),
    sourceUrl: z.string().url().optional(),
    noteType: z.enum(['research', 'study-note', 'guide']).default('research'),
    embedHtml: z.string().optional(),
  }),
});

export const collections = { posts };

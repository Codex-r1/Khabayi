import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    // "professional" = real-world / client / job work, "academic" = school projects
    category: z.enum(['professional', 'academic']),
    year: z.number(),
    role: z.string().optional(),
    client: z.string().optional(),
    stack: z.array(z.string()),
    liveUrl: z.url().optional(),
    repoUrl: z.url().optional(),
    featured: z.boolean().default(false),
    // Set to true to hide a project from the site until it's ready
    draft: z.boolean().default(false),
    // Optional image in /public, e.g. /images/my-app.jpg — shown at the top of the project page
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    // Lower numbers appear first within a section
    order: z.number().default(100),
  }),
});

export const collections = { projects };

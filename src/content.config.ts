import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project in src/content/projects/.
// The schema is checked at build time, so a missing or misspelled field
// fails `pnpm build` instead of shipping a broken card.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(220),
    stack: z.array(z.string()).min(1),
    status: z.enum(['Live', 'In progress', 'Pre-launch', 'Archived']),
    // Public code: link the repo. Private code: leave repo out and give a live URL.
    // A project with neither shows as "links coming soon".
    repo: z.url().optional(),
    live: z.url().optional(),
    // Text for the live link, e.g. "Play it" for a game. Defaults to "Live site".
    liveLabel: z.string().default('Live site'),
    featured: z.boolean().default(false),
    order: z.number().int().default(100),
  }),
});

export const collections = { projects };

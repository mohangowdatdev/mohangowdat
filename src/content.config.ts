import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const CLUSTERS = ['AI-ready data', 'Platforms', 'Context layers', 'Cost control', 'Governance'] as const;

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    published: z.coerce.date(),
    reviewed: z.coerce.date(),
    cluster: z.enum(CLUSTERS),
    thesis: z.number().int().min(1).max(8).optional(),
    summary: z.string(),
    decision: z.string(),
    keyTakeaways: z.array(z.string()).min(2).max(6),
    sources: z
      .array(
        z.object({
          label: z.string(),
          publisher: z.string(),
          date: z.string(),
          url: z.url(),
        }),
      )
      .default([]),
    /** Illustration override; defaults to the cluster's scene (src/lib/art.ts). */
    art: z.enum(['foundations', 'context', 'engines', 'cost', 'governance', 'stack']).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { notes };

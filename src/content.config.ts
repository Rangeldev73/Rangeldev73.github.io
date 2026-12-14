// Content collections: the schema for the projects.
// Every file in src/content/projects/ must match this shape,
// otherwise the build fails and says which field is wrong.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// A text in both languages. Reused by several fields.
const localized = z.object({
  en: z.string(),
  pt: z.string(),
});

const projects = defineCollection({
  // Reads every .yaml file in the folder. The file name becomes the project id.
  loader: glob({ pattern: '**/*.yaml', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: localized,
    highlights: z.object({
      en: z.array(z.string()),
      pt: z.array(z.string()),
    }),
    stack: z.array(z.string()),
    repos: z.array(
      z.object({
        label: z.string(),
        url: z.url(),
      }),
    ).min(1),
    demo: z.url().optional(),
    // true = featured card, false = "More projects" list.
    featured: z.boolean().default(false),
    // Display order: lower numbers appear first.
    order: z.number().int(),
  }),
});

export const collections = { projects };

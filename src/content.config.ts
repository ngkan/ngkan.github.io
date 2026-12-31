import { defineCollection, z } from 'astro:content';
import { file, glob } from 'astro/loaders';

const postSchema = z.object({
  title: z.string(),
  date: z.coerce.date(),
  description: z.string().optional(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
  showTableOfContents: z.boolean().default(true),
  showComments: z.boolean().default(true),
  disqus_url: z.string().optional(),
});

const prototypeSchema = z.object({
  title: z.string(),
  date: z.coerce.date().optional(),
  description: z.string().optional(),
  draft: z.boolean().default(false),
  projectURL: z.string().optional(),
});

const blogging = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blogging' }),
  schema: postSchema,
});

const prototyping = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/prototyping' }),
  schema: prototypeSchema,
});

const cooking = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/cooking' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      note: z.string().optional(),
      image: image().optional(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    }),
});

const snapping = defineCollection({
  loader: file('src/assets/snapping/photos.yaml'),
  schema: ({ image }) =>
    z.object({
      id: z.string(),
      image: image(),
      title: z.string(),
      location: z.string().optional(),
      date: z.coerce.date().optional(),
      caption: z.string().optional(),
      camera: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blogging, prototyping, cooking, snapping };

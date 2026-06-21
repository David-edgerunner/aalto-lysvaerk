import { defineCollection, z } from 'astro:content';

const work = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    number: z.string(),
    year: z.number(),
    typology: z.string(),
    client: z.string(),
    location: z.string(),
    collaborators: z.string(),
    photographer: z.string(),
    cover: z.string().url(),
    brief: z.string(),
    approach: z.string(),
    images: z.array(
      z.object({
        src: z.string().url(),
        alt: z.string(),
        caption: z.string()
      })
    ),
    technical: z.array(
      z.object({
        label: z.string(),
        value: z.string()
      })
    )
  })
});

const journal = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.date(),
    excerpt: z.string()
  })
});

export const collections = { work, journal };

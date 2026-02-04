import { defineCollection, z } from 'astro:content';

const blogCollection = defineCollection({
  type: 'content',
  schema: ({image}) => z.object({
    title: z.string(),
    author: z.string(),
    date: z.date(),
    images: z.object({
      desktop: z.object({
        path: image(), 
        alt: z.string()
      }),
      mobile: z.object({
        path: image(), 
        alt: z.string()
      })
    }),
    tags: z.array(z.string()),
  }),   
});

export const collections = { 'blog': blogCollection };
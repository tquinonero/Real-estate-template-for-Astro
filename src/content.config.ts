import { defineCollection, z } from 'astro:content';

const properties = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    location: z.string(),
    price: z.number(),
    beds: z.number(),
    baths: z.number(),
    sqft: z.number(),
    type: z.enum(['villa', 'apartment', 'cottage', 'bungalow', 'loft', 'chalet']),
    image: z.string(),
    gallery: z.array(z.string()).optional(),
    amenities: z.array(z.string()).optional(),
    yearBuilt: z.number().optional(),
  }),
});

export const collections = { properties };

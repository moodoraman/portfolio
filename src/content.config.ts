import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const proyectos = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/proyectos' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      url: z.string().url().optional(),
      categoria: z.enum(['Web corporativa', 'Tienda online', 'Reservas', 'Hostelería']),
      sector: z.string().optional(),
      servicios: z.array(z.string()).default([]),
      resumen: z.string(),
      imagen: image(),
      orden: z.number().default(100),
      destacado: z.boolean().default(false),
      publicado: z.boolean().default(true),
    }),
});

export const collections = { proyectos };

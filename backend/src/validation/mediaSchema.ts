import { z } from "zod";

export const mediaCreateSchema = z.object({
  title: z.string().min(1),
  type: z.enum(["Movie", "TV Show"]),
  director: z.string().min(1),
  budget: z.string().optional().nullable(),
  location: z.string().optional().nullable(),
  duration: z.string().optional().nullable(),
  year: z.string().optional().nullable(),
  notes: z.string().optional().nullable(),
  posterUrl: z.string().url().optional().nullable()
});

export const mediaUpdateSchema = mediaCreateSchema.partial().extend({
  id: z.number().optional()
});

import { z } from "zod";

export const mediaSchema = z.object({
  title: z.string(),
  type: z.string(),
  director: z.string(),
  budget: z.string(),
  location: z.string(),
  duration: z.string(),
  yearTime: z.string(),
});

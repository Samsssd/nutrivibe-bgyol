import { z } from "zod";

export const recipeInsertSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().min(1),
  prep_time: z.coerce.number().int().positive(),
  servings: z.coerce.number().int().positive(),
  image_url: z.string().url().nullable(),
  ingredients: z.array(z.object({
    name: z.string().min(1),
    quantity: z.string().min(1)
  })),
  steps: z.array(z.string().min(1)),
  product_ids: z.array(z.string().uuid()),
  is_featured: z.boolean()
});

export const recipeUpdateSchema = recipeInsertSchema.partial();

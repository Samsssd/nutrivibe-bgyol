import { z } from "zod";

export const productInsertSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().min(1),
  price: z.coerce.number().positive(),
  stock: z.coerce.number().int().nonnegative(),
  image_url: z.string().url().nullable(),
  benefits: z.array(z.string().min(1)),
  ingredients: z.array(z.string().min(1)),
  is_featured: z.boolean(),
});

export const productUpdateSchema = productInsertSchema.partial();

import { z } from "zod";

export const cartItemInsertSchema = z.object({
  product_id: z.string().uuid(),
  quantity: z.coerce.number().int().positive(),
});

export const cartItemUpdateSchema = cartItemInsertSchema.partial();

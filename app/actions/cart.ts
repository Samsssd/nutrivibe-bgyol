"use server";

import { supabase } from "@/lib/supabase/client";
import { cartItemInsertSchema } from "@/lib/schemas/cart_items";

export async function addToCart(productId: string, quantity: number): Promise<{ success: boolean; error?: string }> {
  const validated = cartItemInsertSchema.safeParse({ product_id: productId, quantity });
  if (!validated.success) return { success: false, error: validated.error.issues[0].message };
  const { error } = await supabase.from('cart_items').insert(validated.data);
  if (error) return { success: false, error: error.message };
  return { success: true };
}

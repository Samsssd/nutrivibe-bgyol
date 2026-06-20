import { create } from "zustand";
import { supabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";
import { CartItem } from "@/lib/supabase/tables";

export interface CartState {
  items: CartItem[];
  loading: boolean;
  error: string | null;
  fetchCart(): Promise<void>;
  addToCart(productId: string, quantity: number): Promise<void>;
  updateQuantity(itemId: string, quantity: number): Promise<void>;
  removeFromCart(itemId: string): Promise<void>;
  clearCart(): Promise<void>;
}

export const useCartStore = create<CartState>()((set, get) => ({
  items: [],
  loading: false,
  error: null,
  fetchCart: async () => {
    set({ loading: true, error: null });
    const { data, error } = await supabase.from(TABLES.cart_items).select('*');
    set({ items: data || [], loading: false, error: error?.message || null });
  },
  addToCart: async (productId: string, quantity: number) => {
    set({ loading: true, error: null });
    const { error } = await supabase.from(TABLES.cart_items).insert({ product_id: productId, quantity });
    if (error) {
      set({ error: error.message, loading: false });
      return;
    }
    await get().fetchCart();
  },
  updateQuantity: async (itemId: string, quantity: number) => {
    set({ loading: true, error: null });
    const { error } = await supabase.from(TABLES.cart_items).update({ quantity }).eq('id', itemId);
    if (error) {
      set({ error: error.message, loading: false });
      return;
    }
    await get().fetchCart();
  },
  removeFromCart: async (itemId: string) => {
    set({ loading: true, error: null });
    const { error } = await supabase.from(TABLES.cart_items).delete().eq('id', itemId);
    if (error) {
      set({ error: error.message, loading: false });
      return;
    }
    await get().fetchCart();
  },
  clearCart: async () => {
    set({ loading: true, error: null });
    const { error } = await supabase.from(TABLES.cart_items).delete();
    if (error) {
      set({ error: error.message, loading: false });
      return;
    }
    set({ items: [], loading: false });
  }
}));

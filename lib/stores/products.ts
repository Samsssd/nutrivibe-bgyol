import { create } from "zustand";
import { supabase } from "@/lib/supabase/client";
import { Product } from "@/lib/supabase/tables";

export interface ProductsState {
  items: Product[];
  loading: boolean;
  error: string | null;
  fetchProducts(): Promise<void>;
  fetchProductBySlug(slug: string): Promise<Product | null>;
}

export const useProductsStore = create<ProductsState>()((set) => ({
  items: [],
  loading: false,
  error: null,
  fetchProducts: async () => {
    set({ loading: true, error: null });
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });
    set({ items: data || [], loading: false, error: error?.message || null });
  },
  fetchProductBySlug: async (slug: string) => {
    set({ loading: true, error: null });
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('slug', slug)
      .single();
    set({ loading: false, error: error?.message || null });
    return data || null;
  }
}));

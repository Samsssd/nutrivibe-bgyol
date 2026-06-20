import { create } from "zustand";
import { supabase } from "@/lib/supabase/client";
import { Recipe } from "@/lib/supabase/tables";

export interface RecipesState {
  items: Recipe[];
  loading: boolean;
  error: string | null;
  fetchRecipes(): Promise<void>;
  fetchRecipeBySlug(slug: string): Promise<Recipe | null>;
}

export const useRecipesStore = create<RecipesState>()((set) => ({
  items: [],
  loading: false,
  error: null,
  fetchRecipes: async () => {
    set({ loading: true, error: null });
    const { data, error } = await supabase
      .from('recipes')
      .select('*')
      .order('created_at', { ascending: false });
    set({ items: data || [], loading: false, error: error?.message || null });
  },
  fetchRecipeBySlug: async (slug) => {
    set({ loading: true, error: null });
    const { data, error } = await supabase
      .from('recipes')
      .select('*')
      .eq('slug', slug)
      .single();
    set({ loading: false, error: error?.message || null });
    return data || null;
  }
}));

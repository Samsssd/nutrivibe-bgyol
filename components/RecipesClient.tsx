"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ChefHat, Search } from "lucide-react";

import { useRecipesStore } from "@/lib/stores/recipes";
import { Recipe } from "@/lib/supabase/tables";
import RecipeCard from "@/components/RecipeCard";

export default function RecipesClient() {
  const items = useRecipesStore((s) => s.items);
  const loading = useRecipesStore((s) => s.loading);
  const error = useRecipesStore((s) => s.error);
  const fetchRecipes = useRecipesStore((s) => s.fetchRecipes);

  const [query, setQuery] = useState("");

  useEffect(() => {
    fetchRecipes();
  }, [fetchRecipes]);

  const filteredRecipes = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return items;
    return items.filter((recipe: Recipe) =>
      recipe.title.toLowerCase().includes(normalized)
    );
  }, [items, query]);

  if (loading && items.length === 0) {
    return (
      <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 animate-pulse items-center justify-center rounded-full bg-secondary">
            <ChefHat className="h-8 w-8 text-muted-foreground" />
          </div>
          <div className="mx-auto mb-4 h-8 w-48 rounded-lg bg-secondary" />
          <div className="mx-auto h-4 w-64 rounded bg-muted" />
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index: number) => (
            <div
              key={index}
              className="aspect-[4/3] animate-pulse rounded-[var(--radius)] bg-secondary"
            />
          ))}
        </div>
      </section>
    );
  }

  if (error && items.length === 0) {
    return (
      <section className="container mx-auto px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl rounded-[var(--radius)] border border-border bg-card p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-secondary">
            <ChefHat className="h-7 w-7 text-muted-foreground" />
          </div>
          <h2 className="font-display text-2xl font-medium text-foreground">
            Oups, une erreur est survenue
          </h2>
          <p className="mt-2 text-muted-foreground">{error}</p>
          <button
            onClick={() => fetchRecipes()}
            className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Réessayer
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] as const }}
        className="mx-auto max-w-3xl text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-medium uppercase tracking-wider text-secondary-foreground">
          <ChefHat className="h-3.5 w-3.5" />
          Recettes healthy
        </span>
        <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
          Inspirez-vous en cuisine
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Des recettes gourmandes et équilibrées pour sublimer vos compléments
          naturels.
        </p>
      </motion.div>

      <div className="mx-auto mt-10 max-w-md">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setQuery(e.target.value)
            }
            placeholder="Rechercher une recette..."
            className="w-full rounded-full border border-border bg-card py-3 pl-12 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      {filteredRecipes.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] as const }}
          className="mt-20 text-center"
        >
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
            <ChefHat className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="font-display text-xl font-medium text-foreground">
            Aucune recette trouvée
          </h3>
          <p className="mt-2 text-muted-foreground">
            Essayez un autre mot-clé ou revenez plus tard.
          </p>
          {query && (
            <button
              onClick={() => setQuery("")}
              className="mt-4 inline-flex items-center justify-center rounded-full bg-secondary px-5 py-2.5 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
            >
              Effacer la recherche
            </button>
          )}
        </motion.div>
      ) : (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredRecipes.map((recipe: Recipe, index: number) => (
            <motion.div
              key={recipe.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.05,
                ease: [0.4, 0, 0.2, 1] as const,
              }}
            >
              <RecipeCard recipe={recipe} />
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}

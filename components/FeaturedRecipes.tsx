"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { AlertCircle, ChefHat, Loader2 } from "lucide-react";
import { useRecipesStore } from "@/lib/stores/recipes";
import { Recipe } from "@/lib/supabase/tables";
import RecipeCard from "@/components/RecipeCard";

export default function FeaturedRecipes() {
  const items = useRecipesStore((s) => s.items);
  const loading = useRecipesStore((s) => s.loading);
  const error = useRecipesStore((s) => s.error);
  const fetchRecipes = useRecipesStore((s) => s.fetchRecipes);

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const ySlow = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const yFast = useTransform(scrollYProgress, [0, 1], [0, 60]);

  useEffect(() => {
    fetchRecipes();
  }, [fetchRecipes]);

  const featuredRecipes = items.filter((recipe: Recipe) => recipe.is_featured);

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-background py-24 lg:py-32"
    >
      <motion.div
        style={{ y: ySlow }}
        className="absolute -left-40 top-1/4 h-[28rem] w-[28rem] rounded-full bg-primary/5 blur-3xl"
      />
      <motion.div
        style={{ y: yFast }}
        className="absolute -right-40 bottom-1/4 h-[28rem] w-[28rem] rounded-full bg-accent/5 blur-3xl"
      />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] as const }}
          className="mb-16 max-w-2xl"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-sm font-medium text-secondary-foreground">
            <ChefHat className="h-4 w-4 text-accent" />
            <span>Nutrition &amp; saveurs</span>
          </div>
          <h2 className="font-display text-4xl font-medium tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Recettes phares
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Découvrez nos créations healthy, conçues pour sublimer vos
            compléments et régaler vos papilles au quotidien.
          </p>
        </motion.div>

        {loading && (
          <div className="flex h-80 flex-col items-center justify-center gap-4 rounded-3xl border border-border bg-card">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
            <p className="text-muted-foreground">Chargement des recettes…</p>
          </div>
        )}

        {error && !loading && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] as const }}
            className="flex h-72 flex-col items-center justify-center gap-5 rounded-3xl border border-border bg-card text-center"
          >
            <div className="rounded-full bg-secondary p-4">
              <AlertCircle className="h-8 w-8 text-accent" />
            </div>
            <div>
              <p className="font-medium text-foreground">
                Impossible de charger les recettes
              </p>
              <p className="mt-1 max-w-md text-sm text-muted-foreground">
                {error}
              </p>
            </div>
            <button
              onClick={() => fetchRecipes()}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Réessayer
            </button>
          </motion.div>
        )}

        {!loading && !error && featuredRecipes.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex h-72 flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card text-center"
          >
            <ChefHat className="mb-3 h-10 w-10 text-muted-foreground/50" />
            <p className="text-lg font-medium text-foreground">
              Aucune recette en vedette
            </p>
            <p className="mt-1 text-muted-foreground">
              Revenez bientôt découvrir nos nouvelles créations.
            </p>
          </motion.div>
        )}

        {!loading && !error && featuredRecipes.length > 0 && (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.12 },
              },
            }}
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {featuredRecipes.map((recipe: Recipe, index: number) => (
              <motion.div
                key={recipe.id}
                variants={{
                  hidden: { opacity: 0, y: 48 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.7,
                      ease: [0.4, 0, 0.2, 1] as const,
                    },
                  },
                }}
                style={{ y: index % 2 === 0 ? ySlow : yFast }}
              >
                <RecipeCard recipe={recipe} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}

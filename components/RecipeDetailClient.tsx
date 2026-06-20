"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, Users, ChefHat, ArrowLeft, UtensilsCrossed, Leaf } from "lucide-react";

import { useRecipesStore } from "@/lib/stores/recipes";
import { useProductsStore } from "@/lib/stores/products";
import { Product, Recipe } from "@/lib/supabase/tables";

export default function RecipeDetailClient(props: { slug: string }) {
  const { slug } = props;

  const recipe = useRecipesStore((state) =>
    state.items.find((item: Recipe) => item.slug === slug)
  );
  const recipeLoading = useRecipesStore((state) => state.loading);
  const recipeError = useRecipesStore((state) => state.error);
  const fetchRecipeBySlug = useRecipesStore((state) => state.fetchRecipeBySlug);

  const products = useProductsStore((state) => state.items);
  const productsLoading = useProductsStore((state) => state.loading);
  const fetchProducts = useProductsStore((state) => state.fetchProducts);

  useEffect(() => {
    void fetchRecipeBySlug(slug);
  }, [slug, fetchRecipeBySlug]);

  useEffect(() => {
    if (products.length === 0) {
      void fetchProducts();
    }
  }, [products.length, fetchProducts]);

  const isLoading = recipeLoading || productsLoading;
  const error = recipeError;

  const associatedProducts = products.filter((product: Product) =>
    recipe?.product_ids.includes(product.id)
  );

  if (isLoading && !recipe) {
    return (
      <section className="min-h-screen bg-background pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="animate-pulse space-y-8">
            <div className="h-8 w-1/3 rounded-lg bg-muted" />
            <div className="aspect-[16/9] w-full rounded-3xl bg-muted" />
            <div className="grid gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2 space-y-4">
                <div className="h-4 w-full rounded bg-muted" />
                <div className="h-4 w-5/6 rounded bg-muted" />
                <div className="h-4 w-4/6 rounded bg-muted" />
              </div>
              <div className="space-y-4">
                <div className="h-4 w-3/4 rounded bg-muted" />
                <div className="h-4 w-1/2 rounded bg-muted" />
                <div className="h-4 w-2/3 rounded bg-muted" />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="min-h-screen bg-background pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="rounded-3xl border border-border bg-card p-12 shadow-sm">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-secondary">
              <UtensilsCrossed className="h-10 w-10 text-muted-foreground" />
            </div>
            <h1 className="font-display text-3xl font-semibold text-foreground">
              Oups, une erreur est survenue
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">{error}</p>
            <Link
              href="/recettes"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <ArrowLeft className="h-4 w-4" />
              Retour aux recettes
            </Link>
          </div>
        </div>
      </section>
    );
  }

  if (!recipe) {
    return (
      <section className="min-h-screen bg-background pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="rounded-3xl border border-border bg-card p-12 shadow-sm">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-secondary">
              <ChefHat className="h-10 w-10 text-muted-foreground" />
            </div>
            <h1 className="font-display text-3xl font-semibold text-foreground">
              Recette introuvable
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Cette recette n&apos;existe pas ou a été déplacée.
            </p>
            <Link
              href="/recettes"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <ArrowLeft className="h-4 w-4" />
              Découvrir nos recettes
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <article className="min-h-screen bg-background">
      <section className="relative overflow-hidden pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10 bg-secondary/30" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] as const }}
          className="mx-auto max-w-6xl"
        >
          <Link
            href="/recettes"
            className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-background transition-transform group-hover:-translate-x-1">
              <ArrowLeft className="h-4 w-4" />
            </span>
            Toutes les recettes
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-accent">
              <Leaf className="h-3.5 w-3.5" />
              Healthy
            </span>
            {recipe.is_featured && (
              <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary">
                Coup de cœur
              </span>
            )}
          </div>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl lg:text-6xl">
            {recipe.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {recipe.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-6">
            <div className="flex items-center gap-3 rounded-2xl bg-background px-5 py-3 shadow-sm">
              <Clock className="h-5 w-5 text-accent" />
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Préparation
                </p>
                <p className="font-display text-lg font-medium text-foreground">
                  {recipe.prep_time} min
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-background px-5 py-3 shadow-sm">
              <Users className="h-5 w-5 text-accent" />
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Portions
                </p>
                <p className="font-display text-lg font-medium text-foreground">
                  {recipe.servings} pers.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.4, 0, 0.2, 1] as const }}
        className="mx-auto -mt-10 max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[var(--radius)] shadow-xl lg:rounded-3xl">
          <Image
            src={recipe.image_url || "/placeholder-recipe.jpg"}
            alt={recipe.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
        </div>
      </motion.div>

      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] as const }}
            className="lg:col-span-1"
          >
            <div className="sticky top-28 rounded-3xl bg-card p-8 shadow-sm ring-1 ring-border">
              <h2 className="flex items-center gap-3 font-display text-2xl font-semibold text-foreground">
                <UtensilsCrossed className="h-6 w-6 text-accent" />
                Ingrédients
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Pour {recipe.servings} personnes
              </p>

              <ul className="mt-8 space-y-4">
                {recipe.ingredients.map((ingredient, index: number) => (
                  <motion.li
                    key={`${ingredient.name}-${index}`}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.05,
                      ease: [0.4, 0, 0.2, 1] as const,
                    }}
                    className="flex items-start justify-between gap-4 border-b border-border pb-4 last:border-0 last:pb-0"
                  >
                    <span className="font-medium text-foreground">{ingredient.name}</span>
                    <span className="whitespace-nowrap text-sm text-muted-foreground">
                      {ingredient.quantity}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.4, 0, 0.2, 1] as const }}
            className="lg:col-span-2"
          >
            <h2 className="font-display text-3xl font-semibold text-foreground">
              Préparation
            </h2>

            <ol className="mt-10 space-y-10">
              {recipe.steps.map((step: string, index: number) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease: [0.4, 0, 0.2, 1] as const,
                  }}
                  className="relative pl-16"
                >
                  <span className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary font-display text-sm font-semibold text-primary-foreground">
                    {index + 1}
                  </span>
                  <p className="pt-1.5 text-lg leading-relaxed text-foreground">
                    {step}
                  </p>
                </motion.li>
              ))}
            </ol>
          </motion.div>
        </div>
      </section>

      {associatedProducts.length > 0 && (
        <section className="border-t border-border bg-secondary/20 py-24 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] as const }}
            >
              <h2 className="font-display text-3xl font-semibold text-foreground">
                Produits associés
              </h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                Boostez cette recette avec nos compléments naturels sélectionnés pour vous.
              </p>
            </motion.div>

            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {associatedProducts.map((product: Product, index: number) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: [0.4, 0, 0.2, 1] as const,
                  }}
                >
                  <Link
                    href={`/produits/${product.slug}`}
                    className="group block overflow-hidden rounded-3xl bg-card shadow-sm ring-1 ring-border transition-shadow hover:shadow-md"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src={product.image_url || "/placeholder-product.jpg"}
                        alt={product.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-lg font-semibold text-foreground">
                        {product.name}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                        {product.description}
                      </p>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="font-display text-xl font-semibold text-primary">
                          {product.price.toFixed(2)} €
                        </span>
                        <span className="rounded-full bg-secondary px-4 py-1.5 text-sm font-medium text-secondary-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                          Voir le produit
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}

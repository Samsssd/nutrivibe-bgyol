"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { AlertCircle, ArrowRight, ChefHat, Leaf, Loader2 } from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FeaturedProducts from "@/components/FeaturedProducts";
import FeaturedRecipes from "@/components/FeaturedRecipes";
import { useProductsStore } from "@/lib/stores/products";
import { useRecipesStore } from "@/lib/stores/recipes";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] as const },
  },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-secondary/30">
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />

      <div className="relative mx-auto flex min-h-[70vh] max-w-6xl flex-col items-center justify-center px-4 py-24 text-center">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="max-w-3xl space-y-8"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-muted-foreground shadow-sm"
          >
            <Leaf className="h-4 w-4 text-primary" />
            <span>100 % naturel & français</span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="font-display text-5xl font-bold leading-tight tracking-tight text-foreground md:text-7xl"
          >
            NutriVibe
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-lg text-muted-foreground md:text-2xl"
          >
            Compléments alimentaires naturels et recettes healthy pour une
            énergie durable au quotidien.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              href="/produits"
              className="inline-flex items-center gap-2 rounded-[var(--radius)] bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-transform hover:scale-105"
            >
              Découvrir nos produits
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/recettes"
              className="inline-flex items-center gap-2 rounded-[var(--radius)] border border-border bg-card px-6 py-3 text-base font-medium text-foreground transition-colors hover:bg-secondary"
            >
              <ChefHat className="h-4 w-4 text-accent" />
              Explorer les recettes
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function HomeSkeleton() {
  return (
    <div className="space-y-16">
      <section className="relative bg-secondary/30">
        <div className="mx-auto flex min-h-[70vh] max-w-6xl flex-col items-center justify-center px-4 py-24 text-center">
          <div className="w-full max-w-3xl space-y-8">
            <div className="mx-auto h-8 w-48 animate-pulse rounded-full bg-muted" />
            <div className="mx-auto h-20 w-3/4 animate-pulse rounded-2xl bg-muted" />
            <div className="mx-auto h-8 w-2/3 animate-pulse rounded-xl bg-muted" />
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <div className="h-12 w-48 animate-pulse rounded-[var(--radius)] bg-muted" />
              <div className="h-12 w-48 animate-pulse rounded-[var(--radius)] bg-muted" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <div className="mb-8 h-10 w-64 animate-pulse rounded-xl bg-muted" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i: number) => (
            <div
              key={i}
              className="h-80 animate-pulse rounded-3xl bg-muted"
            />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="mb-8 h-10 w-64 animate-pulse rounded-xl bg-muted" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i: number) => (
            <div
              key={i}
              className="h-80 animate-pulse rounded-3xl bg-muted"
            />
          ))}
        </div>
      </section>
    </div>
  );
}

function ErrorBanner({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] as const }}
      className="mx-auto max-w-6xl px-4 pt-8"
    >
      <div className="flex flex-col items-start gap-4 rounded-2xl border border-border bg-secondary p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">
              Oups, une erreur est survenue
            </h2>
            <p className="text-muted-foreground">{message}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 rounded-[var(--radius)] bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform hover:scale-105"
        >
          <Loader2 className="h-4 w-4" />
          Réessayer
        </button>
      </div>
    </motion.div>
  );
}

export default function HomePage() {
  const productsState = useProductsStore((s) => ({
    items: s.items,
    loading: s.loading,
    error: s.error,
    fetchProducts: s.fetchProducts,
  }));
  const recipesState = useRecipesStore((s) => ({
    items: s.items,
    loading: s.loading,
    error: s.error,
    fetchRecipes: s.fetchRecipes,
  }));

  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    setInitialized(true);
    void productsState.fetchProducts();
    void recipesState.fetchRecipes();
  }, [productsState.fetchProducts, recipesState.fetchRecipes]);

  const isLoading = !initialized || productsState.loading || recipesState.loading;
  const error = productsState.error || recipesState.error;

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1">
        {isLoading && !error ? (
          <HomeSkeleton />
        ) : error ? (
          <ErrorBanner
            message={error}
            onRetry={() => {
              void productsState.fetchProducts();
              void recipesState.fetchRecipes();
            }}
          />
        ) : (
          <>
            <HeroSection />
            <FeaturedProducts />
            <FeaturedRecipes />
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

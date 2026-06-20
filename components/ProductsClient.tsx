"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Loader2, AlertCircle, PackageX, SlidersHorizontal } from "lucide-react";
import { useProductsStore } from "@/lib/stores/products";
import { Product } from "@/lib/supabase/tables";
import ProductCard from "@/components/ProductCard";

export default function ProductsClient() {
  const items = useProductsStore((s) => s.items);
  const loading = useProductsStore((s) => s.loading);
  const error = useProductsStore((s) => s.error);
  const fetchProducts = useProductsStore((s) => s.fetchProducts);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div className="min-h-screen bg-background">
      <section className="px-4 py-16 sm:px-6 lg:px-8 xl:px-12">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] as const }}
            className="mb-12"
          >
            <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Nos compléments
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Découvrez notre sélection de compléments alimentaires naturels, conçus pour accompagner votre bien-être au quotidien.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.4, 0, 0.2, 1] as const }}
            className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-4"
          >
            <span className="text-sm font-medium text-muted-foreground">
              {loading ? "Chargement..." : `${items.length} produit${items.length > 1 ? "s" : ""}`}
            </span>
            <button
              type="button"
              disabled
              className="inline-flex cursor-not-allowed items-center gap-2 rounded-[var(--radius)] bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground opacity-60"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filtres
            </button>
          </motion.div>

          {loading && (
            <div className="flex min-h-[24rem] flex-col items-center justify-center gap-4 text-muted-foreground">
              <Loader2 className="h-10 w-10 animate-spin text-accent" />
              <p className="text-base">Chargement des produits...</p>
            </div>
          )}

          {!loading && error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] as const }}
              className="flex min-h-[24rem] flex-col items-center justify-center gap-4 rounded-3xl border border-border bg-card p-8 text-center"
            >
              <div className="rounded-full bg-secondary p-4">
                <AlertCircle className="h-8 w-8 text-accent" />
              </div>
              <div>
                <p className="text-lg font-medium text-foreground">Une erreur est survenue</p>
                <p className="mt-1 max-w-md text-sm text-muted-foreground">{error}</p>
              </div>
              <button
                type="button"
                onClick={() => fetchProducts()}
                className="mt-2 inline-flex items-center gap-2 rounded-[var(--radius)] bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Réessayer
              </button>
            </motion.div>
          )}

          {!loading && !error && items.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] as const }}
              className="flex min-h-[24rem] flex-col items-center justify-center gap-4 rounded-3xl border border-border bg-card p-8 text-center"
            >
              <div className="rounded-full bg-secondary p-4">
                <PackageX className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <p className="text-lg font-medium text-foreground">Aucun produit disponible</p>
                <p className="mt-1 max-w-md text-sm text-muted-foreground">
                  Revenez bientôt pour découvrir nos nouveaux compléments naturels.
                </p>
              </div>
            </motion.div>
          )}

          {!loading && !error && items.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] as const }}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {items.map((product: Product, index: number) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.05,
                    ease: [0.4, 0, 0.2, 1] as const,
                  }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}

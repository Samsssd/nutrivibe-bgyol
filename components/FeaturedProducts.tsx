"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { useProductsStore } from "@/lib/stores/products";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/lib/supabase/tables";
import { AlertCircle, RefreshCw } from "lucide-react";

export default function FeaturedProducts() {
  const items = useProductsStore((s) => s.items);
  const loading = useProductsStore((s) => s.loading);
  const error = useProductsStore((s) => s.error);
  const fetchProducts = useProductsStore((s) => s.fetchProducts);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const featuredProducts = items.filter((product: Product) => product.is_featured);

  if (loading) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="h-8 w-48 bg-muted rounded-lg animate-pulse mx-auto mb-4" />
            <div className="h-4 w-72 bg-muted rounded-lg animate-pulse mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, index: number) => (
              <div
                key={index}
                className="bg-card rounded-2xl overflow-hidden border border-border animate-pulse"
              >
                <div className="aspect-square bg-muted" />
                <div className="p-5 space-y-3">
                  <div className="h-5 w-3/4 bg-muted rounded" />
                  <div className="h-4 w-full bg-muted rounded" />
                  <div className="h-4 w-2/3 bg-muted rounded" />
                  <div className="h-10 w-full bg-muted rounded-lg mt-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-display font-semibold text-foreground mb-3">
              Produits phares
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Notre sélection de compléments naturels pour votre bien-être.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] as const }}
            className="bg-secondary/50 border border-border rounded-2xl p-8 text-center"
          >
            <AlertCircle className="w-12 h-12 text-accent mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Impossible de charger les produits
            </h3>
            <p className="text-muted-foreground mb-6">{error}</p>
            <button
              onClick={() => fetchProducts()}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-[var(--radius)] font-medium hover:bg-primary/90 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Réessayer
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  if (featuredProducts.length === 0) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-display font-semibold text-foreground mb-3">
              Produits phares
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Notre sélection de compléments naturels pour votre bien-être.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] as const }}
            className="text-center py-16 bg-card border border-border rounded-2xl"
          >
            <p className="text-muted-foreground">
              Aucun produit phare pour le moment.
            </p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] as const }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-display font-semibold text-foreground mb-3">
            Produits phares
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Notre sélection de compléments naturels pour votre bien-être.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] as const }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {featuredProducts.map((product: Product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

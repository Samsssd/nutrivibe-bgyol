"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingCart, Loader2, Check, AlertCircle } from "lucide-react";
import { useCartStore } from "@/lib/stores/cart";
import type { Product } from "@/lib/supabase/tables";

export default function ProductCard(props: { product: Product }) {
  const { product } = props;

  const addToCart = useCartStore((s) => s.addToCart);

  const [isAdding, setIsAdding] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => setSuccess(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  if (!product) {
    return (
      <div className="flex h-80 items-center justify-center rounded-2xl border border-border bg-card p-6 text-center text-muted-foreground shadow-sm">
        <p>Aucun produit à afficher.</p>
      </div>
    );
  }

  const handleAddToCart = async () => {
    if (product.stock <= 0) return;

    setIsAdding(true);
    setError(null);
    setSuccess(false);

    await addToCart(product.id, 1);

    const cartError = useCartStore.getState().error;
    if (cartError) {
      setError(cartError);
    } else {
      setSuccess(true);
    }

    setIsAdding(false);
  };

  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;

  return (
    <div className="perspective-[1000px]">
      <motion.article
        className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
        style={{ transformStyle: "preserve-3d" }}
        whileHover={{
          y: -10,
          scale: 1.015,
          rotateX: 2,
          rotateY: -2,
        }}
        transition={{
          duration: 0.35,
          ease: [0.4, 0, 0.2, 1] as const,
        }}
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
          {product.is_featured && (
            <span className="absolute left-3 top-3 z-10 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white shadow-sm">
              Coup de cœur
            </span>
          )}
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-muted-foreground">
              <span className="text-sm">Image indisponible</span>
            </div>
          )}
        </div>

        <div className="p-5">
          <div className="mb-3 flex items-start justify-between gap-3">
            <h3 className="font-display text-lg font-semibold leading-tight text-foreground">
              {product.name}
            </h3>
            <span className="whitespace-nowrap font-display text-lg font-bold text-accent">
              {product.price.toFixed(2)} €
            </span>
          </div>

          <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          <div className="mb-4 flex flex-wrap gap-2">
            {product.benefits.slice(0, 3).map((benefit: string) => (
              <span
                key={benefit}
                className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
              >
                {benefit}
              </span>
            ))}
          </div>

          {isLowStock && (
            <p className="mb-3 text-xs font-medium text-accent">
              Plus que {product.stock} en stock
            </p>
          )}

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={isOutOfStock || isAdding}
            className="flex w-full items-center justify-center gap-2 rounded-[var(--radius)] bg-primary px-4 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isAdding ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Ajout en cours...
              </>
            ) : success ? (
              <>
                <Check className="h-4 w-4" />
                Ajouté au panier
              </>
            ) : isOutOfStock ? (
              <>
                <ShoppingCart className="h-4 w-4" />
                Rupture de stock
              </>
            ) : (
              <>
                <ShoppingCart className="h-4 w-4" />
                Ajouter au panier
              </>
            )}
          </button>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute inset-x-3 top-3 z-20 flex items-center gap-2 rounded-xl bg-destructive/10 p-3 text-sm font-medium text-destructive backdrop-blur-sm"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </motion.div>
        )}
      </motion.article>
    </div>
  );
}

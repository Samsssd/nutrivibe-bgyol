"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { AlertCircle, ArrowRight, Loader2, ShoppingBag, Trash2 } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/lib/stores/cart";
import { useProductsStore } from "@/lib/stores/products";
import CartItemComponent from "@/components/CartItem";
import { CartItem, Product } from "@/lib/supabase/tables";

export default function CartClient() {
  const {
    items: cartItems,
    loading: cartLoading,
    error: cartError,
    fetchCart,
    clearCart,
  } = useCartStore();

  const {
    items: products,
    loading: productsLoading,
    error: productsError,
    fetchProducts,
  } = useProductsStore();

  useEffect(() => {
    void fetchCart();
    void fetchProducts();
  }, [fetchCart, fetchProducts]);

  const enrichedItems = cartItems
    .map((item: CartItem) => {
      const product = products.find((p: Product) => p.id === item.product_id);
      return product ? { ...item, product } : null;
    })
    .filter((item): item is CartItem & { product: Product } => item !== null);

  const total = enrichedItems.reduce(
    (sum: number, item: CartItem & { product: Product }) =>
      sum + item.product.price * item.quantity,
    0
  );

  const loading = cartLoading || productsLoading;
  const error = cartError || productsError;

  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-muted-foreground">Chargement de votre panier...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4">
        <div className="rounded-full bg-secondary p-4">
          <AlertCircle className="h-8 w-8 text-accent" />
        </div>
        <p className="max-w-md text-center text-muted-foreground">{error}</p>
        <button
          onClick={() => {
            void fetchCart();
            void fetchProducts();
          }}
          className="rounded-full bg-primary px-6 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Réessayer
        </button>
      </div>
    );
  }

  if (enrichedItems.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4">
        <div className="rounded-full bg-secondary p-6">
          <ShoppingBag className="h-12 w-12 text-muted-foreground" />
        </div>
        <div className="text-center">
          <h2 className="font-display text-2xl font-semibold text-foreground">
            Votre panier est vide
          </h2>
          <p className="mt-2 text-muted-foreground">
            Découvrez nos compléments naturels pour booster votre bien-être.
          </p>
        </div>
        <Link
          href="/produits"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:gap-3"
        >
          Découvrir les produits
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
            Votre panier
          </h1>
          <p className="mt-2 text-muted-foreground">
            {enrichedItems.length} article{enrichedItems.length > 1 ? "s" : ""}
          </p>
        </div>
        <button
          onClick={() => {
            void clearCart();
          }}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <Trash2 className="h-4 w-4" />
          Vider le panier
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {enrichedItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
                ease: [0.4, 0, 0.2, 1] as const,
              }}
            >
              <CartItemComponent item={item} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] as const }}
          className="h-fit rounded-3xl bg-card p-6 shadow-sm ring-1 ring-border"
        >
          <h2 className="font-display text-xl font-semibold text-foreground">
            Récapitulatif
          </h2>
          <div className="mt-6 space-y-3">
            <div className="flex justify-between text-muted-foreground">
              <span>Sous-total</span>
              <span>{total.toFixed(2)} €</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Livraison</span>
              <span>Calculée à la commande</span>
            </div>
          </div>
          <div className="my-6 h-px bg-border" />
          <div className="flex justify-between font-display text-lg font-semibold text-foreground">
            <span>Total</span>
            <span>{total.toFixed(2)} €</span>
          </div>
          <button className="mt-8 w-full rounded-full bg-primary py-4 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg">
            Commander
          </button>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            Paiement sécurisé · Livraison offerte dès 50 €
          </p>
        </motion.div>
      </div>
    </div>
  );
}

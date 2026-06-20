"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Minus, Plus, Trash2, AlertCircle } from "lucide-react";
import Image from "next/image";
import { CartItem, Product } from "@/lib/supabase/tables";
import { useCartStore } from "@/lib/stores/cart";

export default function CartItemComponent(props: { item: CartItem & { product: Product } }) {
  const { item } = props;
  const [isProcessing, setIsProcessing] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeFromCart = useCartStore((s) => s.removeFromCart);

  const totalPrice = item.product.price * item.quantity;

  const formatPrice = (price: number) =>
    price.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const handleUpdateQuantity = async (newQuantity: number) => {
    if (newQuantity < 1) return;
    setIsProcessing(true);
    setLocalError(null);
    try {
      await updateQuantity(item.id, newQuantity);
    } catch (err: unknown) {
      setLocalError(err instanceof Error ? err.message : "Erreur lors de la mise à jour");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRemove = async () => {
    setIsProcessing(true);
    setLocalError(null);
    try {
      await removeFromCart(item.id);
    } catch (err: unknown) {
      setLocalError(err instanceof Error ? err.message : "Erreur lors de la suppression");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] as const }}
      className={`relative flex flex-col sm:flex-row gap-4 p-4 bg-card rounded-2xl border border-border transition-opacity ${
        isProcessing ? "opacity-70" : "opacity-100"
      }`}
    >
      <div className="relative w-full sm:w-24 h-32 sm:h-24 rounded-xl overflow-hidden bg-secondary flex-shrink-0">
        {item.product.image_url ? (
          <Image
            src={item.product.image_url}
            alt={item.product.name}
            fill
            sizes="(max-width: 640px) 100vw, 96px"
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            <span className="text-sm">Image</span>
          </div>
        )}
      </div>

      <div className="flex-1 flex flex-col justify-between min-w-0">
        <div className="flex justify-between items-start gap-4">
          <div className="min-w-0">
            <h3 className="font-display font-medium text-foreground truncate">
              {item.product.name}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {formatPrice(item.product.price)} € / unité
            </p>
          </div>
          <button
            type="button"
            onClick={handleRemove}
            disabled={isProcessing}
            className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors disabled:opacity-50 flex-shrink-0"
            aria-label="Supprimer du panier"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-end justify-between mt-4 sm:mt-0 gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleUpdateQuantity(item.quantity - 1)}
              disabled={isProcessing || item.quantity <= 1}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-border bg-background text-foreground hover:bg-secondary disabled:opacity-40 transition-colors"
              aria-label="Diminuer la quantité"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-8 text-center font-medium text-foreground">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => handleUpdateQuantity(item.quantity + 1)}
              disabled={isProcessing}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-border bg-background text-foreground hover:bg-secondary disabled:opacity-40 transition-colors"
              aria-label="Augmenter la quantité"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <p className="font-display font-semibold text-foreground whitespace-nowrap">
            {formatPrice(totalPrice)} €
          </p>
        </div>

        {localError && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="flex items-center gap-2 mt-3 text-sm text-foreground bg-secondary/50 border border-border rounded-lg p-3"
          >
            <AlertCircle className="w-4 h-4 text-accent flex-shrink-0" />
            <span>{localError}</span>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

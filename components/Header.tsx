"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Leaf,
  ShoppingCart,
  User,
  Menu,
  X,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { useCartStore } from "@/lib/stores/cart";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/produits", label: "Produits" },
  { href: "/recettes", label: "Recettes" },
  { href: "/panier", label: "Panier" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { items, loading, error, fetchCart } = useCartStore((s) => ({
    items: s.items,
    loading: s.loading,
    error: s.error,
    fetchCart: s.fetchCart,
  }));

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const cartCount = items.reduce(
    (sum: number, item) => sum + item.quantity,
    0
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 12 }}
              transition={{ duration: 0.2 }}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground"
            >
              <Leaf className="h-5 w-5" />
            </motion.div>
            <span className="font-display text-xl font-semibold text-foreground">
              NutriVibe
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="header-underline"
                      className="absolute bottom-0 left-4 right-4 h-0.5 bg-accent rounded-full"
                      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] as const }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/panier"
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-colors hover:bg-muted"
            >
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin text-accent" />
              ) : (
                <ShoppingCart className="h-5 w-5" />
              )}
              {!loading && cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground"
                >
                  {cartCount}
                </motion.span>
              )}
            </Link>

            <button
              type="button"
              disabled
              className="hidden sm:flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground opacity-60 cursor-not-allowed transition-opacity"
            >
              <User className="h-4 w-4" />
              Connexion
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex md:hidden h-10 w-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-colors hover:bg-muted"
              aria-label="Ouvrir le menu"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-secondary border-b border-border"
          >
            <div className="mx-auto max-w-7xl px-4 py-2 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm text-secondary-foreground">
                <AlertCircle className="h-4 w-4 text-accent shrink-0" />
                <span>{error}</span>
              </div>
              <button
                type="button"
                onClick={() => fetchCart()}
                className="text-xs font-medium text-primary underline hover:text-foreground"
              >
                Réessayer
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] as const }}
            className="absolute left-0 right-0 top-full border-b border-border bg-background shadow-lg md:hidden"
          >
            <nav className="flex flex-col p-4 gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-secondary text-primary"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <button
                type="button"
                disabled
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-secondary px-4 py-3 text-base font-medium text-secondary-foreground opacity-60 cursor-not-allowed"
              >
                <User className="h-5 w-5" />
                Connexion
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, Users, ArrowRight } from "lucide-react";
import { Recipe } from "@/lib/supabase/tables";

export default function RecipeCard(props: { recipe: Recipe }) {
  const { recipe } = props;
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  if (!recipe) {
    return (
      <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card to-secondary/30 p-6">
        <p className="text-sm text-muted-foreground">Aucune recette disponible</p>
      </div>
    );
  }

  const hasImage = !!recipe.image_url;

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] as const }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card to-secondary/30 shadow-sm transition-shadow hover:shadow-xl"
    >
      <Link
        href={`/recettes/${recipe.slug}`}
        className="relative aspect-[4/3] overflow-hidden bg-secondary"
      >
        {!imageLoaded && !imageError && hasImage && (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-secondary via-muted to-secondary" />
        )}
        {hasImage && !imageError ? (
          <Image
            src={recipe.image_url}
            alt={recipe.title}
            fill
            className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setImageLoaded(true)}
            onError={() => {
              setImageError(true);
              setImageLoaded(true);
            }}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-secondary to-muted">
            <span className="text-sm text-muted-foreground">Image indisponible</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent" />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-2 font-display text-xl font-semibold text-foreground line-clamp-1">
          {recipe.title}
        </h3>
        <p className="mb-4 flex-1 text-sm text-muted-foreground line-clamp-2">
          {recipe.description}
        </p>

        <div className="mb-5 flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-accent" />
            <span>{recipe.prep_time} min</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="h-4 w-4 text-accent" />
            <span>
              {recipe.servings} {recipe.servings > 1 ? "personnes" : "personne"}
            </span>
          </div>
        </div>

        <Link
          href={`/recettes/${recipe.slug}`}
          className="inline-flex items-center justify-center gap-2 rounded-[var(--radius)] bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Voir la recette
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </motion.article>
  );
}

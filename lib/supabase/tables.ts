export const TABLES = {
  products: "app_f1910a_products",
  recipes: "app_f1910a_recipes",
  cart_items: "app_f1910a_cart_items",
} as const;

export type Product = {
  id: string;
  created_at: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  stock: number;
  image_url: string;
  benefits: string[];
  ingredients: string[];
  is_featured: boolean;
};

export type Recipe = {
  id: string;
  created_at: string;
  title: string;
  slug: string;
  description: string;
  prep_time: number;
  servings: number;
  image_url: string;
  ingredients: Array<{name: string; quantity: string}>;
  steps: string[];
  product_ids: string[];
  is_featured: boolean;
};

export type CartItem = {
  id: string;
  created_at: string;
  product_id: string;
  quantity: number;
};

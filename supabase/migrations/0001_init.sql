CREATE TABLE IF NOT EXISTS public.app_f1910a_products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL,
  slug text NOT NULL,
  description text NOT NULL,
  price numeric(10,2) NOT NULL,
  stock integer NOT NULL DEFAULT 0,
  image_url text,
  benefits text[] NOT NULL,
  ingredients text[] NOT NULL,
  is_featured boolean NOT NULL DEFAULT false
);

CREATE TABLE IF NOT EXISTS public.app_f1910a_recipes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  title text NOT NULL,
  slug text NOT NULL,
  description text NOT NULL,
  prep_time integer NOT NULL,
  servings integer NOT NULL,
  image_url text,
  ingredients jsonb NOT NULL,
  steps text[] NOT NULL,
  product_ids uuid[] NOT NULL,
  is_featured boolean NOT NULL DEFAULT false
);

CREATE TABLE IF NOT EXISTS public.app_f1910a_cart_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  product_id uuid REFERENCES public.app_f1910a_products(id) NOT NULL,
  quantity integer NOT NULL DEFAULT 1
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.app_f1910a_products TO anon, authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.app_f1910a_recipes TO anon, authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.app_f1910a_cart_items TO anon, authenticated;

ALTER TABLE public.app_f1910a_products ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.app_f1910a_recipes ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.app_f1910a_cart_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS app_f1910a_products_all ON public.app_f1910a_products;
CREATE POLICY app_f1910a_products_all ON public.app_f1910a_products
  FOR ALL TO anon, authenticated
  USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS app_f1910a_recipes_all ON public.app_f1910a_recipes;
CREATE POLICY app_f1910a_recipes_all ON public.app_f1910a_recipes
  FOR ALL TO anon, authenticated
  USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS app_f1910a_cart_items_all ON public.app_f1910a_cart_items;
CREATE POLICY app_f1910a_cart_items_all ON public.app_f1910a_cart_items
  FOR ALL TO anon, authenticated
  USING (true) WITH CHECK (true);

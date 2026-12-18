-- =========================================================================
-- WED (وِد) Luxury Skincare Store - Complete Supabase Database Schema
-- =========================================================================

-- 1. Create Customers Table
CREATE TABLE IF NOT EXISTS public.customers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT UNIQUE NOT NULL,
  city TEXT,
  address TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Create Orders Table
CREATE TABLE IF NOT EXISTS public.orders (
  id TEXT PRIMARY KEY, 
  order_number TEXT UNIQUE NOT NULL,
  customer_id UUID REFERENCES public.customers(id) ON DELETE RESTRICT,
  status TEXT DEFAULT 'pending',
  items JSONB NOT NULL,
  subtotal NUMERIC CHECK (subtotal >= 0),
  shipping NUMERIC DEFAULT 0 CHECK (shipping >= 0),
  total NUMERIC NOT NULL CHECK (total >= 0),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Create Settings Table
CREATE TABLE IF NOT EXISTS public.settings (
  id TEXT PRIMARY KEY DEFAULT 'store-settings-id',
  store_name TEXT DEFAULT 'وِد',
  store_slogan TEXT DEFAULT 'للعناية الفاخرة بالبشرة',
  whatsapp TEXT DEFAULT '+967770000000',
  whatsapp_orders TEXT DEFAULT '+967770000000',
  whatsapp_courier TEXT DEFAULT '+967771111111',
  email TEXT DEFAULT 'care@wed-beauty.com',
  instagram TEXT DEFAULT 'https://instagram.com/wed_skincare',
  facebook TEXT DEFAULT 'https://facebook.com/wed_skincare',
  tiktok TEXT,
  snapchat TEXT,
  telegram TEXT,
  custom_links JSONB,
  whatsapp_bot_enabled BOOLEAN DEFAULT true,
  whatsapp_admin_alerts_enabled BOOLEAN DEFAULT true,
  whatsapp_customer_confirmation_enabled BOOLEAN DEFAULT true,
  whatsapp_ai_order_prompt_template TEXT,
  ai_inventory_analysis TEXT,
  ai_training_rules JSONB,
  logo_url TEXT,
  top_icon_url TEXT,
  middle_icon_url TEXT,
  bg_url TEXT,
  about_text TEXT DEFAULT 'مجموعات عناية منتقاة بعناية فائقة لتمنح بشرتك لمسة حريرية ونضارة تدوم.',
  express_delivery_fee NUMERIC DEFAULT 1500,
  free_shipping_threshold NUMERIC DEFAULT 30000,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Create Products Table
CREATE TABLE IF NOT EXISTS public.products (
  id TEXT PRIMARY KEY,
  name_ar TEXT NOT NULL,
  name_en TEXT,
  description_ar TEXT,
  ingredients_ar TEXT,
  usage_ar TEXT,
  size TEXT,
  skin_type TEXT DEFAULT 'all',
  goal TEXT DEFAULT 'glow',
  badge TEXT,
  category TEXT NOT NULL,
  price_after NUMERIC NOT NULL,
  price_before NUMERIC,
  stock INTEGER DEFAULT 0,
  images JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Enable Row Level Security (RLS) & Public Policies
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow anonymous insert customers" ON public.customers FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public read customers" ON public.customers FOR SELECT USING (true);
CREATE POLICY "Allow public update customers" ON public.customers FOR UPDATE USING (true);

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow anonymous insert orders" ON public.orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public read orders" ON public.orders FOR SELECT USING (true);
CREATE POLICY "Allow public update orders" ON public.orders FOR UPDATE USING (true);

ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read settings" ON public.settings FOR SELECT USING (true);
CREATE POLICY "Allow public update settings" ON public.settings FOR UPDATE USING (true);
CREATE POLICY "Allow public insert settings" ON public.settings FOR INSERT WITH CHECK (true);

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read products" ON public.products FOR SELECT USING (true);
CREATE POLICY "Allow public update products" ON public.products FOR UPDATE USING (true);
CREATE POLICY "Allow public insert products" ON public.products FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public delete products" ON public.products FOR DELETE USING (true);


-- 6. Product availability and affiliate coupon analytics
CREATE TABLE IF NOT EXISTS public.product_availability (
  product_id TEXT PRIMARY KEY,
  is_available BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.coupons ADD COLUMN IF NOT EXISTS affiliate_name TEXT;
ALTER TABLE public.coupons ADD COLUMN IF NOT EXISTS usage_count INTEGER NOT NULL DEFAULT 0;
ALTER TABLE public.coupons ADD COLUMN IF NOT EXISTS total_sales NUMERIC NOT NULL DEFAULT 0;
ALTER TABLE public.coupons ADD COLUMN IF NOT EXISTS total_discount NUMERIC NOT NULL DEFAULT 0;
ALTER TABLE public.coupons ADD COLUMN IF NOT EXISTS last_used_at TIMESTAMPTZ;

ALTER TABLE public.product_availability ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public can read product availability" ON public.product_availability;
CREATE POLICY "Public can read product availability" ON public.product_availability FOR SELECT USING (TRUE);
DROP POLICY IF EXISTS "Public can insert product availability" ON public.product_availability;
CREATE POLICY "Public can insert product availability" ON public.product_availability FOR INSERT WITH CHECK (TRUE);
DROP POLICY IF EXISTS "Public can update product availability" ON public.product_availability;
CREATE POLICY "Public can update product availability" ON public.product_availability FOR UPDATE USING (TRUE) WITH CHECK (TRUE);

-- 7. Affiliate coupon commissions and per-order usage history
ALTER TABLE public.coupons ADD COLUMN IF NOT EXISTS commission_per_use NUMERIC NOT NULL DEFAULT 500;
ALTER TABLE public.coupons ADD COLUMN IF NOT EXISTS total_commission NUMERIC NOT NULL DEFAULT 0;

CREATE TABLE IF NOT EXISTS public.coupon_usages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  coupon_id UUID NOT NULL REFERENCES public.coupons(id) ON DELETE CASCADE,
  order_id TEXT NOT NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT,
  used_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  sale_amount NUMERIC NOT NULL,
  discount_amount NUMERIC NOT NULL,
  commission_amount NUMERIC NOT NULL,
  UNIQUE (coupon_id, order_id)
);

ALTER TABLE public.coupon_usages ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public can read coupon usages" ON public.coupon_usages;
CREATE POLICY "Public can read coupon usages" ON public.coupon_usages FOR SELECT USING (TRUE);

-- The owner dashboard uses the store's existing lightweight admin gate,
-- so coupon management must be available through the public Supabase client.
ALTER TABLE public.coupons ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public can read coupons" ON public.coupons;
CREATE POLICY "Public can read coupons" ON public.coupons FOR SELECT USING (TRUE);
DROP POLICY IF EXISTS "Public can insert coupons" ON public.coupons;
CREATE POLICY "Public can insert coupons" ON public.coupons FOR INSERT WITH CHECK (TRUE);
DROP POLICY IF EXISTS "Public can update coupons" ON public.coupons;
CREATE POLICY "Public can update coupons" ON public.coupons FOR UPDATE USING (TRUE) WITH CHECK (TRUE);
DROP POLICY IF EXISTS "Public can delete coupons" ON public.coupons;
CREATE POLICY "Public can delete coupons" ON public.coupons FOR DELETE USING (TRUE);

CREATE OR REPLACE FUNCTION public.increment_coupon_stats(
  p_code TEXT,
  p_sale NUMERIC,
  p_discount NUMERIC,
  p_order_id TEXT,
  p_customer_name TEXT,
  p_customer_phone TEXT
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_coupon public.coupons%ROWTYPE;
  v_inserted INTEGER;
  v_commission NUMERIC;
BEGIN
  SELECT * INTO v_coupon
  FROM public.coupons
  WHERE UPPER(code) = UPPER(p_code)
  FOR UPDATE;

  IF NOT FOUND THEN
    RETURN;
  END IF;

  v_commission := COALESCE(v_coupon.commission_per_use, 500);

  INSERT INTO public.coupon_usages (
    coupon_id, order_id, customer_name, customer_phone,
    sale_amount, discount_amount, commission_amount
  ) VALUES (
    v_coupon.id, p_order_id, COALESCE(p_customer_name, 'غير مسجل'), p_customer_phone,
    p_sale, p_discount, v_commission
  )
  ON CONFLICT (coupon_id, order_id) DO NOTHING;

  GET DIAGNOSTICS v_inserted = ROW_COUNT;

  IF v_inserted > 0 THEN
    UPDATE public.coupons
    SET usage_count = COALESCE(usage_count, 0) + 1,
        total_sales = COALESCE(total_sales, 0) + COALESCE(p_sale, 0),
        total_discount = COALESCE(total_discount, 0) + COALESCE(p_discount, 0),
        total_commission = COALESCE(total_commission, 0) + v_commission,
        last_used_at = NOW()
    WHERE id = v_coupon.id;
  END IF;
END;
$$;

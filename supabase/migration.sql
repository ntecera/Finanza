-- =============================================================
-- SubTracker - SQL Migration for Supabase
-- Run this in your Supabase SQL Editor
-- =============================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================================
-- PROFILES TABLE (Extension of Supabase Auth)
-- =============================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE,
  full_name TEXT,
  avatar_url TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================================
-- SUBSCRIPTIONS TABLE
-- =============================================================
CREATE TABLE IF NOT EXISTS public.subscriptions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  cost DECIMAL(10, 2) NOT NULL,
  currency TEXT DEFAULT 'USD',
  billing_cycle TEXT CHECK (billing_cycle IN ('monthly', 'yearly')),
  category TEXT NOT NULL,
  next_billing_date DATE,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================================
-- INDEXES
-- =============================================================
CREATE INDEX IF NOT EXISTS idx_subscriptions_user_id ON public.subscriptions(user_id);
CREATE INDEX IF NOT EXISTS idx_subscriptions_category ON public.subscriptions(category);

-- =============================================================
-- ROW LEVEL SECURITY (RLS)
-- =============================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;

-- Profiles policies
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;
CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Subscriptions policies
DROP POLICY IF EXISTS "Users can manage own subscriptions" ON public.subscriptions;
CREATE POLICY "Users can manage own subscriptions"
  ON public.subscriptions FOR ALL
  USING (auth.uid() = user_id);

-- =============================================================
-- TRIGGER: Auto-create profile on user signup
-- =============================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, updated_at)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    NOW()
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Drop trigger if exists and recreate
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- =============================================================
-- SEED DATA (Sample Subscriptions in Spanish)
-- =============================================================
-- This block attempts to insert sample data for the most recently created user.
-- If no user exists, it does nothing.
DO $$
DECLARE
  target_user_id UUID;
BEGIN
  -- Get the most recently created user ID from auth.users
  SELECT id INTO target_user_id FROM auth.users ORDER BY created_at DESC LIMIT 1;

  -- Only proceed if a user exists
  IF target_user_id IS NOT NULL THEN
    
    -- Check if user already has subscriptions to avoid duplicates on re-run
    IF NOT EXISTS (SELECT 1 FROM public.subscriptions WHERE user_id = target_user_id) THEN
      
      -- ChatGPT Plus
      INSERT INTO public.subscriptions (user_id, name, cost, currency, billing_cycle, category, next_billing_date, is_active)
      VALUES (target_user_id, 'ChatGPT Plus', 20.00, 'USD', 'monthly', 'IA', (CURRENT_DATE + INTERVAL '1 month'), true);

      -- Midjourney
      INSERT INTO public.subscriptions (user_id, name, cost, currency, billing_cycle, category, next_billing_date, is_active)
      VALUES (target_user_id, 'Midjourney Standard', 30.00, 'USD', 'monthly', 'IA', (CURRENT_DATE + INTERVAL '15 days'), true);

      -- Claude Pro
      INSERT INTO public.subscriptions (user_id, name, cost, currency, billing_cycle, category, next_billing_date, is_active)
      VALUES (target_user_id, 'Claude Pro', 20.00, 'USD', 'monthly', 'IA', (CURRENT_DATE + INTERVAL '20 days'), true);

      -- Perplexity Pro
      INSERT INTO public.subscriptions (user_id, name, cost, currency, billing_cycle, category, next_billing_date, is_active)
      VALUES (target_user_id, 'Perplexity Pro', 20.00, 'USD', 'monthly', 'IA', (CURRENT_DATE + INTERVAL '5 days'), true);

      -- GitHub Copilot
      INSERT INTO public.subscriptions (user_id, name, cost, currency, billing_cycle, category, next_billing_date, is_active)
      VALUES (target_user_id, 'GitHub Copilot', 10.00, 'USD', 'monthly', 'Desarrollo', (CURRENT_DATE + INTERVAL '25 days'), true);

      RAISE NOTICE 'Sample data inserted for user: %', target_user_id;
    ELSE
      RAISE NOTICE 'User % already has subscriptions. Skipping seed.', target_user_id;
    END IF;

  ELSE
    RAISE NOTICE 'No users found in auth.users. Please sign up a user first.';
  END IF;
END;
$$;

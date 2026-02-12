-- =============================================================
-- SEED DATA script for specific user: nadiatecera13@gmail.com
-- Run this in your Supabase SQL Editor
-- =============================================================

DO $$
DECLARE
  target_user_id UUID;
BEGIN
  -- 1. Find the user ID by email
  SELECT id INTO target_user_id FROM auth.users WHERE email = 'nadiatecera13@gmail.com';

  -- 2. Insert subscriptions if user exists
  IF target_user_id IS NOT NULL THEN
    
    -- ChatGPT Plus
    INSERT INTO public.subscriptions (user_id, name, cost, currency, billing_cycle, category, next_billing_date, is_active)
    VALUES (target_user_id, 'ChatGPT Plus', 20.00, 'USD', 'monthly', 'IA', (CURRENT_DATE + INTERVAL '1 month'), true);

    -- Midjourney Standard
    INSERT INTO public.subscriptions (user_id, name, cost, currency, billing_cycle, category, next_billing_date, is_active)
    VALUES (target_user_id, 'Midjourney Standard', 30.00, 'USD', 'monthly', 'IA', (CURRENT_DATE + INTERVAL '15 days'), true);

    -- Claude Pro
    INSERT INTO public.subscriptions (user_id, name, cost, currency, billing_cycle, category, next_billing_date, is_active)
    VALUES (target_user_id, 'Claude Pro', 20.00, 'USD', 'monthly', 'IA', (CURRENT_DATE + INTERVAL '20 days'), true);

    -- Perplexity Pro
    INSERT INTO public.subscriptions (user_id, name, cost, currency, billing_cycle, category, next_billing_date, is_active)
    VALUES (target_user_id, 'Perplexity Pro', 20.00, 'USD', 'monthly', 'IA', (CURRENT_DATE + INTERVAL '5 days'), true);

    -- GitHub Copilot (Category: Desarrollo)
    INSERT INTO public.subscriptions (user_id, name, cost, currency, billing_cycle, category, next_billing_date, is_active)
    VALUES (target_user_id, 'GitHub Copilot', 10.00, 'USD', 'monthly', 'Desarrollo', (CURRENT_DATE + INTERVAL '25 days'), true);

    RAISE NOTICE '5 AI subscriptions added for user: % (Email: nadiatecera13@gmail.com)', target_user_id;

  ELSE
    RAISE NOTICE 'User with email nadiatecera13@gmail.com was not found in auth.users.';
  END IF;
END;
$$;

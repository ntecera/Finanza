export type BillingCycle = 'monthly' | 'yearly';

export type Category =
  | 'IA'
  | 'Diseño'
  | 'Marketing'
  | 'Desarrollo'
  | 'Productividad'
  | 'Entretenimiento'
  | 'Nube'
  | 'Comunicación'
  | 'Otros';

export interface Profile {
  id: string;
  email: string | null;
  full_name: string | null;
  avatar_url: string | null;
  updated_at: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  name: string;
  cost: number;
  currency: string;
  billing_cycle: BillingCycle;
  category: Category;
  next_billing_date: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface SubscriptionFormData {
  name: string;
  cost: number;
  currency: string;
  billing_cycle: BillingCycle;
  category: Category;
  next_billing_date: string;
  is_active: boolean;
}

export const CATEGORIES: Category[] = [
  'IA',
  'Diseño',
  'Marketing',
  'Desarrollo',
  'Productividad',
  'Entretenimiento',
  'Nube',
  'Comunicación',
  'Otros',
];

export const CATEGORY_COLORS: Record<Category, string> = {
  IA: '#8b5cf6',
  Diseño: '#f97316',
  Marketing: '#ec4899',
  Desarrollo: '#3b82f6',
  Productividad: '#22c55e',
  Entretenimiento: '#eab308',
  Nube: '#06b6d4',
  Comunicación: '#6366f1',
  Otros: '#9ca3af',
};

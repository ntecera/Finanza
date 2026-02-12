'use client';

import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/lib/supabase';
import type { Subscription, SubscriptionFormData } from '@/types';

export function useSubscriptions() {
    const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const supabase = createClient();

    const fetchSubscriptions = useCallback(async () => {
        setLoading(true);
        setError(null);

        const { data, error: fetchError } = await supabase
            .from('subscriptions')
            .select('*')
            .order('created_at', { ascending: false });

        if (fetchError) {
            setError(fetchError.message);
        } else {
            setSubscriptions(data || []);
        }
        setLoading(false);
    }, [supabase]);

    useEffect(() => {
        fetchSubscriptions();
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    const addSubscription = async (formData: SubscriptionFormData) => {
        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (!user) throw new Error('No autenticado');

        const { data, error: insertError } = await supabase
            .from('subscriptions')
            .insert({
                ...formData,
                user_id: user.id,
            })
            .select()
            .single();

        if (insertError) throw new Error(insertError.message);

        setSubscriptions((prev) => [data, ...prev]);
        return data;
    };

    const updateSubscription = async (
        id: string,
        formData: Partial<SubscriptionFormData>
    ) => {
        const { data, error: updateError } = await supabase
            .from('subscriptions')
            .update({ ...formData, updated_at: new Date().toISOString() })
            .eq('id', id)
            .select()
            .single();

        if (updateError) throw new Error(updateError.message);

        setSubscriptions((prev) =>
            prev.map((sub) => (sub.id === id ? data : sub))
        );
        return data;
    };

    const deleteSubscription = async (id: string) => {
        const { error: deleteError } = await supabase
            .from('subscriptions')
            .delete()
            .eq('id', id);

        if (deleteError) throw new Error(deleteError.message);

        setSubscriptions((prev) => prev.filter((sub) => sub.id !== id));
    };

    const toggleActive = async (id: string, isActive: boolean) => {
        return updateSubscription(id, { is_active: isActive });
    };

    // Computed values
    const activeSubscriptions = subscriptions.filter((s) => s.is_active);

    const monthlyCost = activeSubscriptions.reduce((total, sub) => {
        if (sub.billing_cycle === 'monthly') {
            return total + Number(sub.cost);
        } else {
            return total + Number(sub.cost) / 12;
        }
    }, 0);

    const yearlyCost = monthlyCost * 12;

    const categoryBreakdown = activeSubscriptions.reduce(
        (acc, sub) => {
            const monthlyCostNormalized =
                sub.billing_cycle === 'monthly'
                    ? Number(sub.cost)
                    : Number(sub.cost) / 12;
            acc[sub.category] = (acc[sub.category] || 0) + monthlyCostNormalized;
            return acc;
        },
        {} as Record<string, number>
    );

    return {
        subscriptions,
        activeSubscriptions,
        loading,
        error,
        monthlyCost,
        yearlyCost,
        categoryBreakdown,
        fetchSubscriptions,
        addSubscription,
        updateSubscription,
        deleteSubscription,
        toggleActive,
    };
}

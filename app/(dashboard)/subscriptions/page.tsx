'use client';

import React, { useState } from 'react';
import { useSubscriptions } from '@/hooks/useSubscriptions';
import { SubscriptionForm } from '@/components/forms/SubscriptionForm';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import type { Subscription, SubscriptionFormData, Category } from '@/types';
import {
    Plus,
    Pencil,
    Trash2,
    ToggleLeft,
    ToggleRight,
} from 'lucide-react';

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
    }).format(value);
};

export default function SubscriptionsPage() {
    const {
        subscriptions,
        loading,
        addSubscription,
        updateSubscription,
        deleteSubscription,
        toggleActive,
    } = useSubscriptions();

    const [showForm, setShowForm] = useState(false);
    const [editingSub, setEditingSub] = useState<Subscription | null>(null);
    const [deletingId, setDeletingId] = useState<string | null>(null);

    const handleAdd = async (data: SubscriptionFormData) => {
        await addSubscription(data);
        setShowForm(false);
    };

    const handleEdit = async (data: SubscriptionFormData) => {
        if (!editingSub) return;
        await updateSubscription(editingSub.id, data);
        setEditingSub(null);
    };

    const handleDelete = async (id: string) => {
        setDeletingId(id);
        try {
            await deleteSubscription(id);
        } finally {
            setDeletingId(null);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <div className="text-center">
                    <div className="w-10 h-10 border-2 border-orange-500/30 border-t-orange-500 rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-sm text-[var(--text-secondary)]">
                        Cargando suscripciones...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white">Suscripciones</h1>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">
                        Gestiona todas tus suscripciones digitales
                    </p>
                </div>
                {!showForm && !editingSub && (
                    <Button onClick={() => setShowForm(true)}>
                        <Plus className="w-4 h-4" />
                        Nueva Suscripción
                    </Button>
                )}
            </div>

            {/* Form */}
            {showForm && (
                <div className="animate-fade-in">
                    <SubscriptionForm
                        onSubmit={handleAdd}
                        onCancel={() => setShowForm(false)}
                    />
                </div>
            )}

            {editingSub && (
                <div className="animate-fade-in">
                    <SubscriptionForm
                        initialData={{
                            name: editingSub.name,
                            cost: Number(editingSub.cost),
                            currency: editingSub.currency,
                            billing_cycle: editingSub.billing_cycle,
                            category: editingSub.category,
                            next_billing_date: editingSub.next_billing_date || '',
                            is_active: editingSub.is_active,
                        }}
                        onSubmit={handleEdit}
                        onCancel={() => setEditingSub(null)}
                        isEditing
                    />
                </div>
            )}

            {/* Subscriptions List */}
            {subscriptions.length === 0 ? (
                <Card className="text-center py-12">
                    <div className="w-16 h-16 rounded-2xl bg-orange-500/10 flex items-center justify-center mx-auto mb-4">
                        <Plus className="w-8 h-8 text-orange-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                        Sin suscripciones
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] max-w-sm mx-auto">
                        Comienza agregando tu primera suscripción para monitorear tus gastos digitales.
                    </p>
                </Card>
            ) : (
                <div className="grid gap-4">
                    {subscriptions.map((sub, index) => (
                        <Card
                            key={sub.id}
                            hover
                            className={`animate-fade-in ${!sub.is_active ? 'opacity-60' : ''
                                }`}
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-500/5 border border-orange-500/10 flex items-center justify-center shrink-0">
                                        <span className="text-lg font-bold text-orange-400">
                                            {sub.name[0].toUpperCase()}
                                        </span>
                                    </div>
                                    <div>
                                        <h3 className="text-base font-semibold text-white">
                                            {sub.name}
                                        </h3>
                                        <div className="flex items-center gap-3 mt-1">
                                            <Badge category={sub.category as Category}>
                                                {sub.category}
                                            </Badge>
                                            <span className="text-xs text-[var(--text-muted)]">
                                                {sub.billing_cycle === 'monthly'
                                                    ? 'Mensual'
                                                    : 'Anual'}
                                            </span>
                                            {sub.next_billing_date && (
                                                <span className="text-xs text-[var(--text-muted)]">
                                                    Próximo cobro:{' '}
                                                    {new Date(sub.next_billing_date).toLocaleDateString(
                                                        'es-ES'
                                                    )}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <p className="text-lg font-bold text-white">
                                        {formatCurrency(Number(sub.cost))}
                                        <span className="text-xs font-normal text-[var(--text-muted)] ml-1">
                                            /{sub.billing_cycle === 'monthly' ? 'mes' : 'año'}
                                        </span>
                                    </p>

                                    <div className="flex items-center gap-1.5">
                                        <button
                                            onClick={() => toggleActive(sub.id, !sub.is_active)}
                                            className="p-2 rounded-lg hover:bg-white/5 transition-colors"
                                            title={sub.is_active ? 'Desactivar' : 'Activar'}
                                        >
                                            {sub.is_active ? (
                                                <ToggleRight className="w-5 h-5 text-green-400" />
                                            ) : (
                                                <ToggleLeft className="w-5 h-5 text-[var(--text-muted)]" />
                                            )}
                                        </button>
                                        <button
                                            onClick={() => setEditingSub(sub)}
                                            className="p-2 rounded-lg hover:bg-white/5 text-[var(--text-muted)] hover:text-blue-400 transition-colors"
                                            title="Editar"
                                        >
                                            <Pencil className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(sub.id)}
                                            disabled={deletingId === sub.id}
                                            className="p-2 rounded-lg hover:bg-red-500/10 text-[var(--text-muted)] hover:text-red-400 transition-colors disabled:opacity-50"
                                            title="Eliminar"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}

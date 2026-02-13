'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { CATEGORIES } from '@/types';
import type { SubscriptionFormData, BillingCycle, Category } from '@/types';
import { z } from 'zod';
import { X } from 'lucide-react';

const subscriptionSchema = z.object({
    name: z.string().min(1, 'El nombre es requerido'),
    cost: z.number().positive('El costo debe ser positivo'),
    currency: z.string().default('USD'),
    billing_cycle: z.enum(['monthly', 'yearly']),
    category: z.string().min(1, 'La categoría es requerida'),
    next_billing_date: z.string().min(1, 'La fecha de cobro es requerida'),
    is_active: z.boolean().default(true),
});

interface SubscriptionFormProps {
    initialData?: Partial<SubscriptionFormData>;
    onSubmit: (data: SubscriptionFormData) => Promise<void>;
    onCancel: () => void;
    isEditing?: boolean;
}

export function SubscriptionForm({
    initialData,
    onSubmit,
    onCancel,
    isEditing = false,
}: SubscriptionFormProps) {
    const [formData, setFormData] = useState<SubscriptionFormData>({
        name: initialData?.name || '',
        cost: initialData?.cost || 0,
        currency: initialData?.currency || 'USD',
        billing_cycle: initialData?.billing_cycle || 'monthly',
        category: initialData?.category || 'Entretenimiento',
        next_billing_date: initialData?.next_billing_date || '',
        is_active: initialData?.is_active ?? true,
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrors({});

        const validation = subscriptionSchema.safeParse(formData);
        if (!validation.success) {
            const fieldErrors: Record<string, string> = {};
            validation.error.issues.forEach((err) => {
                if (err.path[0]) {
                    fieldErrors[err.path[0] as string] = err.message;
                }
            });
            setErrors(fieldErrors);
            return;
        }

        setLoading(true);
        try {
            await onSubmit(formData);
        } catch (err) {
            setErrors({ form: (err as Error).message });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">
                    {isEditing ? 'Editar Suscripción' : 'Nueva Suscripción'}
                </h3>
                <button
                    onClick={onCancel}
                    className="p-2 rounded-lg hover:bg-white/5 text-[var(--text-muted)] hover:text-white transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>

            {errors.form && (
                <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                    {errors.form}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="Nombre"
                        placeholder="ej. Netflix, Spotify"
                        value={formData.name}
                        onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                        }
                        error={errors.name}
                        required
                    />

                    <Input
                        label="Costo"
                        type="number"
                        step="0.01"
                        min="0"
                        placeholder="9.99"
                        value={formData.cost || ''}
                        onChange={(e) =>
                            setFormData({ ...formData, cost: parseFloat(e.target.value) || 0 })
                        }
                        error={errors.cost}
                        required
                    />

                    <Select
                        label="Ciclo de Facturación"
                        value={formData.billing_cycle}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                billing_cycle: e.target.value as BillingCycle,
                            })
                        }
                        options={[
                            { value: 'monthly', label: 'Mensual' },
                            { value: 'yearly', label: 'Anual' },
                        ]}
                        error={errors.billing_cycle}
                    />

                    <Select
                        label="Categoría"
                        value={formData.category}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                category: e.target.value as Category,
                            })
                        }
                        options={CATEGORIES.map((cat) => ({
                            value: cat,
                            label: cat,
                        }))}
                        error={errors.category}
                    />

                    <Input
                        label="Próxima Fecha de Cobro"
                        type="date"
                        value={formData.next_billing_date}
                        onChange={(e) =>
                            setFormData({ ...formData, next_billing_date: e.target.value })
                        }
                        error={errors.next_billing_date}
                        required
                    />

                    <Select
                        label="Moneda"
                        value={formData.currency}
                        onChange={(e) =>
                            setFormData({ ...formData, currency: e.target.value })
                        }
                        options={[
                            { value: 'USD', label: 'USD ($)' },
                            { value: 'EUR', label: 'EUR (€)' },
                            { value: 'ARS', label: 'ARS ($)' },
                            { value: 'MXN', label: 'MXN ($)' },
                        ]}
                    />
                </div>

                <div className="flex items-center gap-3 pt-2">
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            checked={formData.is_active}
                            onChange={(e) =>
                                setFormData({ ...formData, is_active: e.target.checked })
                            }
                            className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-[var(--bg-input)] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500" />
                    </label>
                    <span className="text-sm text-[var(--text-secondary)]">
                        Suscripción Activa
                    </span>
                </div>

                <div className="flex gap-3 pt-4">
                    <Button type="submit" loading={loading}>
                        {isEditing ? 'Guardar Cambios' : 'Crear Suscripción'}
                    </Button>
                    <Button type="button" variant="ghost" onClick={onCancel}>
                        Cancelar
                    </Button>
                </div>
            </form>
        </div>
    );
}

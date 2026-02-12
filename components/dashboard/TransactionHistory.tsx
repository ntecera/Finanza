'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { CATEGORIES } from '@/types';
import type { Subscription, Category } from '@/types';
import { Filter } from 'lucide-react';

interface TransactionHistoryProps {
    subscriptions: Subscription[];
}

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
    }).format(value);
};

const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('es-ES', {
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
    });
};

export function TransactionHistory({
    subscriptions,
}: TransactionHistoryProps) {
    const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>(
        'all'
    );

    const filteredSubscriptions = useMemo(() => {
        if (selectedCategory === 'all') return subscriptions;
        return subscriptions.filter((s) => s.category === selectedCategory);
    }, [subscriptions, selectedCategory]);

    return (
        <Card className="col-span-2">
            <CardHeader>
                <CardTitle>Historial de Suscripciones</CardTitle>
                <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-[var(--text-muted)]" />
                    <select
                        value={selectedCategory}
                        onChange={(e) =>
                            setSelectedCategory(e.target.value as Category | 'all')
                        }
                        className="bg-[var(--bg-input)] border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-orange-500/50 appearance-none cursor-pointer"
                    >
                        <option value="all">Todas</option>
                        {CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                                {cat}
                            </option>
                        ))}
                    </select>
                </div>
            </CardHeader>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="text-left text-xs text-[var(--text-muted)] uppercase tracking-wider">
                            <th className="pb-3 font-medium">Suscripción</th>
                            <th className="pb-3 font-medium">Monto</th>
                            <th className="pb-3 font-medium">Ciclo</th>
                            <th className="pb-3 font-medium">Categoría</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.04]">
                        {filteredSubscriptions.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={4}
                                    className="py-8 text-center text-sm text-[var(--text-muted)]"
                                >
                                    {selectedCategory === 'all'
                                        ? 'No hay suscripciones registradas'
                                        : `No hay suscripciones en "${selectedCategory}"`}
                                </td>
                            </tr>
                        ) : (
                            filteredSubscriptions.map((sub, index) => (
                                <tr
                                    key={sub.id}
                                    className="group hover:bg-white/[0.02] transition-colors animate-fade-in"
                                    style={{ animationDelay: `${index * 50}ms` }}
                                >
                                    <td className="py-3.5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-500/5 border border-orange-500/10 flex items-center justify-center">
                                                <span className="text-sm font-bold text-orange-400">
                                                    {sub.name[0].toUpperCase()}
                                                </span>
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-white">
                                                    {sub.name}
                                                </p>
                                                <p className="text-xs text-[var(--text-muted)]">
                                                    {sub.is_active ? 'Activa' : 'Inactiva'}
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-3.5">
                                        <span
                                            className={`text-sm font-semibold ${sub.is_active ? 'text-red-400' : 'text-[var(--text-muted)]'
                                                }`}
                                        >
                                            -{formatCurrency(Number(sub.cost))}
                                        </span>
                                    </td>
                                    <td className="py-3.5">
                                        <span className="text-sm text-[var(--text-secondary)]">
                                            {sub.billing_cycle === 'monthly' ? 'Mensual' : 'Anual'}
                                        </span>
                                    </td>
                                    <td className="py-3.5">
                                        <Badge category={sub.category as Category}>
                                            {sub.category}
                                        </Badge>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </Card>
    );
}

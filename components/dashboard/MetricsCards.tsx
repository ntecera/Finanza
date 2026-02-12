'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import {
    DollarSign,
    TrendingUp,
    CreditCard,
    Calendar,
} from 'lucide-react';

interface MetricsCardsProps {
    monthlyCost: number;
    yearlyCost: number;
    activeCount: number;
    totalCount: number;
}

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
    }).format(value);
};

export function MetricsCards({
    monthlyCost,
    yearlyCost,
    activeCount,
    totalCount,
}: MetricsCardsProps) {
    const metrics = [
        {
            title: 'Costo Mensual',
            value: formatCurrency(monthlyCost),
            subtitle: 'Suscripciones activas normalizadas',
            icon: DollarSign,
            color: 'from-orange-500 to-amber-500',
            shadowColor: 'shadow-orange-500/20',
            iconBg: 'bg-orange-500/10',
            iconColor: 'text-orange-400',
        },
        {
            title: 'Gasto Anual Estimado',
            value: formatCurrency(yearlyCost),
            subtitle: 'Proyección basada en el mes actual',
            icon: TrendingUp,
            color: 'from-blue-500 to-cyan-500',
            shadowColor: 'shadow-blue-500/20',
            iconBg: 'bg-blue-500/10',
            iconColor: 'text-blue-400',
        },
        {
            title: 'Suscripciones Activas',
            value: activeCount.toString(),
            subtitle: `${totalCount} total registradas`,
            icon: CreditCard,
            color: 'from-green-500 to-emerald-500',
            shadowColor: 'shadow-green-500/20',
            iconBg: 'bg-green-500/10',
            iconColor: 'text-green-400',
        },
        {
            title: 'Próximo Cobro',
            value: 'Pronto',
            subtitle: 'Revisa tus fechas de cobro',
            icon: Calendar,
            color: 'from-purple-500 to-violet-500',
            shadowColor: 'shadow-purple-500/20',
            iconBg: 'bg-purple-500/10',
            iconColor: 'text-purple-400',
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {metrics.map((metric, index) => (
                <Card
                    key={metric.title}
                    hover
                    className={`animate-fade-in`}
                >
                    <div
                        className="flex items-start justify-between"
                        style={{ animationDelay: `${index * 100}ms` }}
                    >
                        <div className="space-y-2">
                            <p className="text-sm text-[var(--text-secondary)] font-medium">
                                {metric.title}
                            </p>
                            <p className="text-2xl font-bold text-white tracking-tight">
                                {metric.value}
                            </p>
                            <p className="text-xs text-[var(--text-muted)]">
                                {metric.subtitle}
                            </p>
                        </div>
                        <div
                            className={`w-11 h-11 rounded-xl ${metric.iconBg} flex items-center justify-center`}
                        >
                            <metric.icon className={`w-5 h-5 ${metric.iconColor}`} />
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    );
}

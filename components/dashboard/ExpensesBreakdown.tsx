'use client';

import React from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { CATEGORY_COLORS } from '@/types';
import type { Category } from '@/types';

interface ExpensesBreakdownProps {
    categoryBreakdown: Record<string, number>;
    monthlyCost: number;
}

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
    }).format(value);
};

export function ExpensesBreakdown({
    categoryBreakdown,
    monthlyCost,
}: ExpensesBreakdownProps) {
    const categories = Object.entries(categoryBreakdown)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5);

    // Generate some monthly trend data
    const trendData = [
        { month: 'Ago', value: monthlyCost * 0.85 },
        { month: 'Sep', value: monthlyCost * 0.9 },
        { month: 'Oct', value: monthlyCost * 0.95 },
        { month: 'Nov', value: monthlyCost * 0.98 },
        { month: 'Dic', value: monthlyCost },
        { month: 'Ene', value: monthlyCost * 1.02 },
    ];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Desglose de Gastos</CardTitle>
            </CardHeader>

            <div className="mb-4">
                <p className="text-xs text-[var(--text-muted)] mb-1">Costo mensual total</p>
                <p className="text-3xl font-bold text-white tracking-tight">
                    {formatCurrency(monthlyCost)}
                </p>
            </div>

            <div className="h-[120px] mb-5 -ml-2">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trendData}>
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="rgba(255,255,255,0.03)"
                            vertical={false}
                        />
                        <XAxis
                            dataKey="month"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#6b7280', fontSize: 10 }}
                        />
                        <YAxis hide />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#1a1a2e',
                                border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: '12px',
                                color: '#fff',
                                fontSize: '12px',
                            }}
                            formatter={(value: any) => [formatCurrency(Number(value)), 'Gasto']}
                        />
                        <Line
                            type="monotone"
                            dataKey="value"
                            stroke="#f97316"
                            strokeWidth={2}
                            dot={false}
                            activeDot={{ r: 4, fill: '#f97316' }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            <div className="space-y-3">
                {categories.map(([category, cost]) => (
                    <div key={category} className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                            <span
                                className="w-2 h-2 rounded-full"
                                style={{
                                    backgroundColor:
                                        CATEGORY_COLORS[category as Category] || '#9ca3af',
                                }}
                            />
                            <span className="text-sm text-[var(--text-secondary)]">
                                {category}
                            </span>
                        </div>
                        <span className="text-sm font-medium text-white">
                            {formatCurrency(cost)}
                        </span>
                    </div>
                ))}
            </div>
        </Card>
    );
}

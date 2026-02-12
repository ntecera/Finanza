'use client';

import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from 'recharts';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import type { Subscription } from '@/types';

interface MoneyFlowChartProps {
    subscriptions: Subscription[];
}

const MONTHS = [
    'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun',
    'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic',
];

export function MoneyFlowChart({ subscriptions }: MoneyFlowChartProps) {
    // Generate monthly data — show how much is due each month
    const monthlyData = MONTHS.map((month, index) => {
        let monthlyTotal = 0;
        let yearlyPortion = 0;

        subscriptions
            .filter((s) => s.is_active)
            .forEach((sub) => {
                if (sub.billing_cycle === 'monthly') {
                    monthlyTotal += Number(sub.cost);
                } else {
                    // For yearly subscriptions, show cost in billing month or spread
                    if (sub.next_billing_date) {
                        const billingMonth = new Date(sub.next_billing_date).getMonth();
                        if (billingMonth === index) {
                            yearlyPortion += Number(sub.cost);
                        }
                    } else {
                        yearlyPortion += Number(sub.cost) / 12;
                    }
                }
            });

        return {
            name: month,
            Mensual: Math.round(monthlyTotal * 100) / 100,
            Anual: Math.round(yearlyPortion * 100) / 100,
        };
    });

    return (
        <Card className="col-span-2">
            <CardHeader>
                <CardTitle>Flujo de Dinero</CardTitle>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-sm bg-orange-500" />
                        <span className="text-xs text-[var(--text-secondary)]">Mensual</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-sm bg-blue-500" />
                        <span className="text-xs text-[var(--text-secondary)]">Anual</span>
                    </div>
                </div>
            </CardHeader>

            <div className="h-[280px] -ml-2">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlyData}>
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="rgba(255,255,255,0.05)"
                            vertical={false}
                        />
                        <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#6b7280', fontSize: 12 }}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#6b7280', fontSize: 12 }}
                            tickFormatter={(value) => `$${value}`}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#1a1a2e',
                                border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: '12px',
                                color: '#fff',
                                fontSize: '13px',
                            }}
                            cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                        />
                        <Bar
                            dataKey="Mensual"
                            fill="#f97316"
                            radius={[4, 4, 0, 0]}
                            maxBarSize={24}
                        />
                        <Bar
                            dataKey="Anual"
                            fill="#3b82f6"
                            radius={[4, 4, 0, 0]}
                            maxBarSize={24}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
}

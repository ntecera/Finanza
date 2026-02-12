'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Zap, ArrowUpRight } from 'lucide-react';

interface CostSummaryCardProps {
    monthlyCost: number;
    subscriptionCount: number;
}

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
    }).format(value);
};

export function CostSummaryCard({
    monthlyCost,
    subscriptionCount,
}: CostSummaryCardProps) {
    return (
        <Card className="relative overflow-hidden">
            {/* Background gradient decoration */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-blue-500/5 pointer-events-none" />
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="relative">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-white">
                        Costo de Vida Digital
                    </h3>
                    <span className="text-xs text-[var(--text-secondary)] hover:text-orange-400 cursor-pointer transition-colors flex items-center gap-1">
                        Ver Todo <ArrowUpRight className="w-3 h-3" />
                    </span>
                </div>

                {/* Card Visual */}
                <div className="bg-gradient-to-br from-[#1a1a2e] to-[#0d0d18] rounded-2xl p-5 border border-white/[0.08] mb-5">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-8 h-8 rounded-lg gradient-orange flex items-center justify-center">
                            <Zap className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-sm font-medium text-[var(--text-secondary)]">
                            SubTracker
                        </span>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] mb-1">Gasto Mensual Total</p>
                    <p className="text-3xl font-bold text-white tracking-tight">
                        {formatCurrency(monthlyCost)}
                        <span className="text-sm font-normal text-[var(--text-muted)] ml-2">
                            USD
                        </span>
                    </p>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="text-center py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-colors cursor-pointer">
                        <p className="text-2xl font-bold text-white">{subscriptionCount}</p>
                        <p className="text-xs text-[var(--text-muted)] mt-0.5">Activas</p>
                    </div>
                    <div className="text-center py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-colors cursor-pointer">
                        <p className="text-2xl font-bold text-white">
                            {formatCurrency(monthlyCost * 12)}
                        </p>
                        <p className="text-xs text-[var(--text-muted)] mt-0.5">Anual Est.</p>
                    </div>
                </div>
            </div>
        </Card>
    );
}

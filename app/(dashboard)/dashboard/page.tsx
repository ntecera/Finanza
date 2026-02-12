'use client';

import React from 'react';
import { useSubscriptions } from '@/hooks/useSubscriptions';
import { MetricsCards } from '@/components/dashboard/MetricsCards';
import { MoneyFlowChart } from '@/components/dashboard/MoneyFlowChart';
import { CostSummaryCard } from '@/components/dashboard/CostSummaryCard';
import { TransactionHistory } from '@/components/dashboard/TransactionHistory';
import { ExpensesBreakdown } from '@/components/dashboard/ExpensesBreakdown';

export default function DashboardPage() {
    const {
        subscriptions,
        activeSubscriptions,
        loading,
        monthlyCost,
        yearlyCost,
        categoryBreakdown,
    } = useSubscriptions();

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <div className="text-center">
                    <div className="w-10 h-10 border-2 border-orange-500/30 border-t-orange-500 rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-sm text-[var(--text-secondary)]">
                        Cargando dashboard...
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
                    <h1 className="text-2xl font-bold text-white">Dashboard</h1>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">
                        Resumen de tus suscripciones digitales
                    </p>
                </div>
            </div>

            {/* Metrics Row */}
            <MetricsCards
                monthlyCost={monthlyCost}
                yearlyCost={yearlyCost}
                activeCount={activeSubscriptions.length}
                totalCount={subscriptions.length}
            />

            {/* Charts Row */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <MoneyFlowChart subscriptions={subscriptions} />
                <CostSummaryCard
                    monthlyCost={monthlyCost}
                    subscriptionCount={activeSubscriptions.length}
                />
            </div>

            {/* Transaction History + Breakdown */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <TransactionHistory subscriptions={subscriptions} />
                <ExpensesBreakdown
                    categoryBreakdown={categoryBreakdown}
                    monthlyCost={monthlyCost}
                />
            </div>
        </div>
    );
}

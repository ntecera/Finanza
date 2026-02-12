import React from 'react';
import { CATEGORY_COLORS } from '@/types';
import type { Category } from '@/types';

interface BadgeProps {
    children: React.ReactNode;
    category?: Category;
    variant?: 'default' | 'outline';
    className?: string;
}

export function Badge({
    children,
    category,
    variant = 'default',
    className = '',
}: BadgeProps) {
    const color = category ? CATEGORY_COLORS[category] : '#9ca3af';

    if (variant === 'outline') {
        return (
            <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-lg border transition-colors ${className}`}
                style={{
                    color: color,
                    borderColor: `${color}40`,
                    backgroundColor: `${color}10`,
                }}
            >
                <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: color }}
                />
                {children}
            </span>
        );
    }

    return (
        <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-lg ${className}`}
            style={{
                backgroundColor: `${color}20`,
                color: color,
            }}
        >
            <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: color }}
            />
            {children}
        </span>
    );
}

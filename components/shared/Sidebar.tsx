'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
    LayoutDashboard,
    CreditCard,
    Settings,
    LogOut,
    Zap,
} from 'lucide-react';
import { createClient } from '@/lib/supabase';

const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Suscripciones', href: '/subscriptions', icon: CreditCard },
    { name: 'Configuración', href: '/settings', icon: Settings },
];

interface SidebarProps {
    userEmail?: string;
    userName?: string;
}

export function Sidebar({ userEmail, userName }: SidebarProps) {
    const pathname = usePathname();
    const router = useRouter();
    const supabase = createClient();

    const handleSignOut = async () => {
        await supabase.auth.signOut();
        router.push('/login');
    };

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 bg-[var(--bg-sidebar)] border-r border-white/[0.06] flex flex-col z-50">
            {/* Logo */}
            <div className="p-6 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl gradient-orange flex items-center justify-center">
                    <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white tracking-tight">
                    SubTracker
                </span>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-3 py-4 space-y-1">
                {navigation.map((item) => {
                    const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`
                flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium
                transition-all duration-200 group
                ${isActive
                                    ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20'
                                    : 'text-[var(--text-secondary)] hover:text-white hover:bg-white/5'
                                }
              `}
                        >
                            <item.icon
                                className={`w-5 h-5 transition-colors ${isActive ? 'text-orange-400' : 'text-[var(--text-muted)] group-hover:text-white'
                                    }`}
                            />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>

            {/* User Section */}
            <div className="p-4 border-t border-white/[0.06]">
                <div className="flex items-center gap-3 px-2 mb-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-500 to-blue-500 flex items-center justify-center text-white text-sm font-bold">
                        {userName ? userName[0].toUpperCase() : userEmail ? userEmail[0].toUpperCase() : 'U'}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">
                            {userName || 'Usuario'}
                        </p>
                        <p className="text-xs text-[var(--text-muted)] truncate">
                            {userEmail || ''}
                        </p>
                    </div>
                </div>
                <button
                    onClick={handleSignOut}
                    className="flex items-center gap-2 w-full px-4 py-2 rounded-xl text-sm text-[var(--text-muted)] hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
                >
                    <LogOut className="w-4 h-4" />
                    Cerrar Sesión
                </button>
            </div>
        </aside>
    );
}

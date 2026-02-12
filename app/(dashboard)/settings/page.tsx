'use client';

import React, { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { User, Mail, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function SettingsPage() {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [avatarUrl, setAvatarUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const supabase = createClient();

    useEffect(() => {
        async function loadProfile() {
            const {
                data: { user },
            } = await supabase.auth.getUser();
            if (!user) return;

            setEmail(user.email || '');

            const { data: profile } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .single();

            if (profile) {
                setFullName(profile.full_name || '');
                setAvatarUrl(profile.avatar_url || '');
            }
        }

        loadProfile();
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    const handleSave = async () => {
        setLoading(true);
        setMessage('');
        setError('');

        const {
            data: { user },
        } = await supabase.auth.getUser();
        if (!user) {
            setError('No autenticado');
            setLoading(false);
            return;
        }

        const { error: updateError } = await supabase
            .from('profiles')
            .upsert({
                id: user.id,
                full_name: fullName,
                avatar_url: avatarUrl,
                email: email,
                updated_at: new Date().toISOString(),
            });

        if (updateError) {
            setError(updateError.message);
        } else {
            setMessage('Perfil actualizado correctamente');
        }

        setLoading(false);
    };

    return (
        <div className="space-y-6 max-w-2xl">
            <div>
                <h1 className="text-2xl font-bold text-white">Configuración</h1>
                <p className="text-sm text-[var(--text-secondary)] mt-1">
                    Administra tu perfil y preferencias
                </p>
            </div>

            <Card>
                <h3 className="text-lg font-semibold text-white mb-6">
                    Información del Perfil
                </h3>

                {message && (
                    <div className="flex items-center gap-2 p-3 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm mb-4">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        {message}
                    </div>
                )}

                {error && (
                    <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm mb-4">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        {error}
                    </div>
                )}

                <div className="space-y-5">
                    {/* Avatar Preview */}
                    <div className="flex items-center gap-4 mb-2">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-blue-500 flex items-center justify-center text-white text-xl font-bold">
                            {fullName ? fullName[0].toUpperCase() : email ? email[0].toUpperCase() : 'U'}
                        </div>
                        <div>
                            <p className="text-white font-medium">{fullName || 'Sin nombre'}</p>
                            <p className="text-sm text-[var(--text-muted)]">{email}</p>
                        </div>
                    </div>

                    <Input
                        label="Nombre Completo"
                        placeholder="Tu nombre"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        icon={<User className="w-4 h-4" />}
                    />

                    <Input
                        label="Email"
                        type="email"
                        value={email}
                        disabled
                        icon={<Mail className="w-4 h-4" />}
                    />

                    <Input
                        label="URL del Avatar"
                        placeholder="https://..."
                        value={avatarUrl}
                        onChange={(e) => setAvatarUrl(e.target.value)}
                    />

                    <Button onClick={handleSave} loading={loading}>
                        Guardar Cambios
                    </Button>
                </div>
            </Card>
        </div>
    );
}

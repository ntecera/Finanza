import { createClient } from '@/lib/supabase-server';
import { redirect } from 'next/navigation';
import { Sidebar } from '@/components/shared/Sidebar';

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        redirect('/login');
    }

    // Fetch profile
    const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

    return (
        <div className="min-h-screen bg-[var(--bg-primary)]">
            <Sidebar
                userEmail={user.email}
                userName={profile?.full_name || undefined}
            />
            <main className="ml-64 p-8 min-h-screen">
                {children}
            </main>
        </div>
    );
}

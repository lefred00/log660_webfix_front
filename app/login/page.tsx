'use client';

import React, { useState } from 'react';
import type { FormEvent } from 'react';
import { useAuth } from '@/app/context/AuthContext';
import { useRouter } from 'next/navigation';

// La forme que renvoie ton endpoint /login
type LoginResponse = { firstName: string; lastName: string };

export default function LoginPage() {
    const { login } = useAuth(); // <-- doit accepter: login({ firstName, lastName })
    const router = useRouter();
    const [loading, setLoading] = useState<boolean>(false);
    const [err, setErr] = useState<string>('');

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setErr('');
        setLoading(true);

        const fd = new FormData(e.currentTarget);
        const email = String(fd.get('email') ?? '');
        const password = String(fd.get('password') ?? '');

        try {
            const base =
                (process.env.NEXT_PUBLIC_API_URL as string | undefined)?.replace(/\/+$/, '') ||
                'http://localhost:8080';

            const res = await fetch(`${base}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include', // OK si tu poses un cookie côté backend
                body: JSON.stringify({ email, password }),
            });

            if (!res.ok) {
                const text = (await res.text().catch(() => '')).trim();
                throw new Error(text || 'Identifiants invalides');
            }

            // ⬇️ NOUVEAU: on lit le JSON et on passe les noms au contexte
            const data = (await res.json()) as LoginResponse;
            login({ firstName: data.firstName, lastName: data.lastName });

            router.push('/');
        } catch (e) {
            const msg = e instanceof Error ? e.message : 'Erreur de connexion';
            setErr(msg);
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="min-h-svh flex items-center justify-center p-6">
            <div className="w-full max-w-sm rounded-2xl border border-black/10 dark:border-white/10 p-6 shadow-sm">
                <h1 className="text-xl mb-4">Se connecter</h1>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                        <label htmlFor="email" className="text-sm">Email</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            autoComplete="email"
                            disabled={loading}
                            className="h-10 rounded-lg border border-black/10 dark:border-white/15 bg-transparent px-3 outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20"
                            placeholder="Email"
                        />
                    </div>

                    <div className="flex flex-col gap-1">
                        <label htmlFor="password" className="text-sm">Mot de passe</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            required
                            autoComplete="current-password"
                            disabled={loading}
                            className="h-10 rounded-lg border border-black/10 dark:border-white/15 bg-transparent px-3 outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20"
                            placeholder="Password"
                        />
                    </div>

                    {err && <p className="text-sm text-red-600" aria-live="polite">{err}</p>}

                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-2 h-10 rounded-lg bg-black text-white dark:bg-white dark:text-black disabled:opacity-60"
                    >
                        {loading ? 'Connexion…' : 'Log in'}
                    </button>
                </form>
            </div>
        </main>
    );
}

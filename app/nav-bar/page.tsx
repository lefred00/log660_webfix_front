'use client';

import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react';
import { useAuth } from '@/app/context/AuthContext';
import { useRouter } from 'next/navigation';
import { UserCircleIcon, ChevronDownIcon } from '@heroicons/react/24/solid';

export default function NavBar() {
    const { authenticated, user, logout } = useAuth();
    const router = useRouter();

    const [open, setOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const btnRef = useRef<HTMLButtonElement>(null);

    // Fermer au clic extérieur + Esc
    useEffect(() => {
        function onClickOutside(e: MouseEvent) {
            if (!open) return;
            const t = e.target as Node;
            if (menuRef.current?.contains(t) || btnRef.current?.contains(t)) return;
            setOpen(false);
        }
        function onEscape(e: KeyboardEvent) {
            if (e.key === 'Escape') setOpen(false);
        }
        document.addEventListener('mousedown', onClickOutside);
        document.addEventListener('keydown', onEscape);
        return () => {
            document.removeEventListener('mousedown', onClickOutside);
            document.removeEventListener('keydown', onEscape);
        };
    }, [open]);

    function handleLogout() {
        logout();
        setOpen(false);
        router.push('/login');
    }

    return (
        <nav className="w-full flex items-center justify-between p-4 border-b border-black/10 dark:border-white/10">
            {/* Gauche : logo */}
            <div className="flex items-center gap-3">
                <Image
                    src="/logo.png"
                    alt="Webfix logo"
                    width={120}
                    height={80}
                    className="invert"
                    priority
                />
            </div>

            {/* Droite : menu utilisateur */}
            {authenticated && user ? (
                <div className="relative" ref={menuRef}>
                    <button
                        ref={btnRef}
                        onClick={() => setOpen(v => !v)}
                        aria-haspopup="menu"
                        aria-expanded={open}
                        className="flex items-center gap-2 rounded-lg border border-black/10 dark:border-white/10 px-3 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
                    >
                        {/* Icône profil (Heroicons) */}
                        <UserCircleIcon className="h-5 w-5 opacity-80" aria-hidden="true" />
                        <span className="whitespace-nowrap">
                          {user.firstName} {user.lastName}
                        </span>
                        {/* Chevron (Heroicons) */}
                        <ChevronDownIcon
                            className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`}
                            aria-hidden="true"
                        />
                    </button>

                    {/* Dropdown */}
                    {open && (
                        <div
                            role="menu"
                            aria-label="User menu"
                            className="absolute right-0 mt-2 w-44 overflow-hidden rounded-lg border border-black/10 dark:border-white/10 bg-white dark:bg-neutral-900 shadow-lg"
                        >
                            <button
                                onClick={handleLogout}
                                role="menuitem"
                                className="w-full text-left px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10"
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            ) : (
                <div />
            )}
        </nav>
    );
}

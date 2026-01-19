'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { useState } from 'react';

const publicLinks = [
    { href: '/', label: 'Home' },
    { href: '/events', label: 'Events' },
    { href: '/schedule', label: 'Schedule' }
];

const authLinks = [
    { href: '/dashboard', label: 'Dashboard' }
];

const adminLinks = [
    { href: '/admin', label: 'Admin' }
];

export function Navbar() {
    const pathname = usePathname();
    const { user, isAuthenticated, logout } = useAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const isAdmin = user?.role === 'admin' || user?.role === 'event_head';

    const allLinks = [
        ...publicLinks,
        ...(isAuthenticated ? authLinks : []),
        ...(isAdmin ? adminLinks : [])
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-40 bg-[#02030A]/90 backdrop-blur-md border-b border-[#1A1B25]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <span className="text-xl font-bold text-white">
                            Astro<span className="text-[#00D9FF]">nix</span>
                        </span>
                        <span className="text-lg">🚀</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-6">
                        {allLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    'text-sm font-medium transition-colors',
                                    pathname === link.href
                                        ? 'text-[#00D9FF]'
                                        : 'text-[#A0A0B0] hover:text-white'
                                )}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Auth Buttons */}
                    <div className="hidden md:flex items-center gap-3">
                        {isAuthenticated ? (
                            <>
                                <span className="text-sm text-[#A0A0B0]">
                                    Hi, {user?.name.split(' ')[0]}
                                </span>
                                <Button variant="ghost" size="sm" onClick={logout}>
                                    Logout
                                </Button>
                            </>
                        ) : (
                            <>
                                <Link href="/auth/login">
                                    <Button variant="ghost" size="sm">
                                        Login
                                    </Button>
                                </Link>
                                <Link href="/auth/register">
                                    <Button variant="primary" size="sm">
                                        Register
                                    </Button>
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-[#A0A0B0] hover:text-white"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            {isMobileMenuOpen ? (
                                <>
                                    <path d="M18 6 6 18" />
                                    <path d="m6 6 12 12" />
                                </>
                            ) : (
                                <>
                                    <path d="M4 12h16" />
                                    <path d="M4 6h16" />
                                    <path d="M4 18h16" />
                                </>
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden py-4 border-t border-[#1A1B25] animate-fade-in">
                        <div className="flex flex-col gap-2">
                            {allLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={cn(
                                        'px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                                        pathname === link.href
                                            ? 'bg-[#00D9FF]/10 text-[#00D9FF]'
                                            : 'text-[#A0A0B0] hover:bg-[#0A0B12] hover:text-white'
                                    )}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <div className="flex gap-2 mt-4 px-3">
                                {isAuthenticated ? (
                                    <Button variant="ghost" size="sm" onClick={logout} className="w-full">
                                        Logout
                                    </Button>
                                ) : (
                                    <>
                                        <Link href="/auth/login" className="flex-1">
                                            <Button variant="ghost" size="sm" className="w-full">
                                                Login
                                            </Button>
                                        </Link>
                                        <Link href="/auth/register" className="flex-1">
                                            <Button variant="primary" size="sm" className="w-full">
                                                Register
                                            </Button>
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}

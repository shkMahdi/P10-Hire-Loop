"use client";

import Link from "next/link";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { data: session, isPending } = authClient.useSession();
    const router = useRouter();

    const handleLogout = async () => {
        await authClient.signOut();
        router.push("/");
        router.refresh();
    };

    const navLinks = [
        { name: "Browse Jobs", href: "/jobs" },
        { name: "Company", href: "/companies" },
        { name: "Pricing", href: "/pricing" },
    ];

    return (
        <header className="w-full bg-transparent py-4 absolute top-0 left-0 z-50">
            <div className="max-w-7xl mx-auto px-4">
                <nav className="bg-[#1B1B1B]/40 backdrop-blur-md border border-white/5 rounded-2xl px-6 lg:px-8 h-16 flex items-center justify-between relative">
                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                            <span className="text-[#0095FF]">hire</span>
                            <span className="text-[#FF7A00]">loop</span>
                        </h1>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-6 lg:gap-10">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-white text-sm hover:text-[#0095FF] transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}

                        {/* Divider */}
                        <div className="h-6 w-px bg-white/20" />

                        {isPending ? (
                            <div className="w-20 h-4 bg-white/10 animate-pulse rounded" />
                        ) : session ? (
                            <div className="flex items-center gap-6">
                                <span className="text-white text-sm font-medium">
                                   Hi, {" "} {session.user.name}
                                </span>
                                <button
                                    onClick={handleLogout}
                                    className="text-gray-400 text-sm font-medium hover:text-white transition-colors cursor-pointer"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <>
                                {/* Sign In */}
                                <Link
                                    href="/auth/login"
                                    className="text-[#0095FF] text-sm font-medium hover:text-[#33abff] transition-colors"
                                >
                                    Sign In
                                </Link>

                                {/* CTA Button */}
                                <Link
                                    href="/auth/register"
                                    className="px-6 lg:px-8 py-3 rounded-xl bg-[#0095FF] hover:bg-[#007acc] text-white font-medium transition-all duration-300 shadow-lg shadow-[#0095FF]/20 text-sm"
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button 
                        className="md:hidden text-white p-2 hover:bg-white/5 rounded-lg transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? (
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>

                    {/* Mobile Navigation Dropdown */}
                    {isOpen && (
                        <div className="absolute top-20 left-0 right-0 bg-[#1B1B1B] border border-white/5 rounded-2xl p-6 flex flex-col gap-4 md:hidden shadow-2xl z-50">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-white text-base hover:text-[#0095FF] transition-colors py-2 border-b border-white/5"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="flex flex-col gap-4 pt-2">
                                {session ? (
                                    <>
                                        <div className="text-white text-base font-medium py-2 text-center border-b border-white/5">
                                            {session.user.name}
                                        </div>
                                        <button
                                            onClick={() => {
                                                handleLogout();
                                                setIsOpen(false);
                                            }}
                                            className="text-gray-400 text-base font-medium py-2 text-center hover:text-white transition-colors"
                                        >
                                            Logout
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            href="/auth/login"
                                            className="text-[#0095FF] text-base font-medium hover:text-[#33abff] transition-colors py-2 text-center"
                                            onClick={() => setIsOpen(false)}
                                        >
                                            Sign In
                                        </Link>
                                        <Link
                                            href="/auth/register"
                                            className="px-8 py-4 rounded-xl bg-[#0095FF] hover:bg-[#007acc] text-white font-medium transition-all duration-300 shadow-lg shadow-[#0095FF]/20 text-center"
                                            onClick={() => setIsOpen(false)}
                                        >
                                            Get Started
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
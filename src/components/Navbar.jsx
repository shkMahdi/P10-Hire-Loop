import Link from "next/link";

const Navbar = () => {
    const navLinks = [
        { name: "Browse Jobs", href: "/jobs" },
        { name: "Company", href: "/companies" },
        { name: "Pricing", href: "/pricing" },
    ];

    return (
        <header className="w-full bg-black py-4">
            <div className="max-w-7xl mx-auto px-4">
                <nav className="bg-[#1B1B1B] border border-white/5 rounded-2xl px-6 lg:px-8 h-16 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <h1 className="text-4xl font-extrabold tracking-tight">
                            <span className="text-[#0095FF]">hire</span>
                            <span className="text-[#FF7A00]">loop</span>
                        </h1>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-10">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-white text-sm hover:text-[#6C63FF] transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}

                        {/* Divider */}
                        <div className="h-6 w-px bg-white/20" />

                        {/* Sign In */}
                        <Link
                            href="/login"
                            className="text-[#6C63FF] text-sm font-medium hover:text-[#7C74FF] transition-colors"
                        >
                            Sign In
                        </Link>

                        {/* CTA Button */}
                        <Link
                            href="/register"
                            className="px-8 py-3 rounded-xl bg-[#635BFF] hover:bg-[#564FE0] text-white font-medium transition-all duration-300 shadow-lg shadow-[#635BFF]/20"
                        >
                            Get Started
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button className="md:hidden text-white">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-6 h-6"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    </button>
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
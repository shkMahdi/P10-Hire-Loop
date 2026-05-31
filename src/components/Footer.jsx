import Link from "next/link";
import {
    LogoGithub,
    LogoFacebook,
    LogoLinkedin,
} from "@gravity-ui/icons";

const Footer = () => {
    return (
        <footer className="relative bg-black text-white overflow-hidden">
            {/* Background Grid Effect */}
            <div
                className="absolute inset-0 opacity-20"
                style={{
                    backgroundImage: `
            linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
          `,
                    backgroundSize: "40px 40px",
                }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
                    {/* Logo & Description */}
                    <div className="lg:col-span-2">
                        <Link
                            href="/"
                            className="text-4xl font-extrabold tracking-tight inline-block"
                        >
                            <span className="text-[#0095FF]">hire</span>
                            <span className="text-[#FF8A00]">loop</span>
                        </Link>

                        <p className="mt-8 text-gray-400 max-w-sm leading-8">
                            The AI-native career platform. Built for people who take their
                            work seriously.
                        </p>

                        {/* Social Links */}
                        <div className="flex items-center gap-3 mt-14">
                            <Link
                                href="https://facebook.com"
                                target="_blank"
                                className="w-11 h-11 rounded-xl bg-zinc-900 hover:bg-zinc-800 transition flex items-center justify-center"
                            >
                                <LogoFacebook className="w-5 h-5" />
                            </Link>

                            <Link
                                href="https://github.com"
                                target="_blank"
                                className="w-11 h-11 rounded-xl  bg-zinc-900 hover:bg-zinc-800 transition flex items-center justify-center"
                            >
                                <LogoGithub className="w-5 h-5" />
                            </Link>

                            <Link
                                href="https://linkedin.com"
                                target="_blank"
                                className="w-11 h-11 rounded-xl bg-zinc-900 hover:bg-zinc-800 transition flex items-center justify-center"
                            >
                                <LogoLinkedin className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>

                    {/* Product */}
                    <div>
                        <h3 className="text-[#4F46E5] font-medium mb-6">Product</h3>

                        <ul className="space-y-4 text-gray-400">
                            <li>
                                <Link href="#">Job Discovery</Link>
                            </li>
                            <li>
                                <Link href="#">Worker AI</Link>
                            </li>
                            <li>
                                <Link href="#">Companies</Link>
                            </li>
                            <li>
                                <Link href="#">Salary Data</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Navigations */}
                    <div>
                        <h3 className="text-[#4F46E5] font-medium mb-6">Navigations</h3>

                        <ul className="space-y-4 text-gray-400">
                            <li>
                                <Link href="#">Help Center</Link>
                            </li>
                            <li>
                                <Link href="#">Career Library</Link>
                            </li>
                            <li>
                                <Link href="/contact">Contact</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h3 className="text-[#4F46E5] font-medium mb-6">Resources</h3>

                        <ul className="space-y-4 text-gray-400">
                            <li>
                                <Link href="#">Brand Guideline</Link>
                            </li>
                            <li>
                                <Link href="#">Newsroom</Link>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-20 border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
                    <p>Copyright 2024 — Programming Hero</p>

                    <div className="flex items-center gap-6">
                        <Link href="#">Terms & Policy</Link>
                        <Link href="#">Privacy Guideline</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
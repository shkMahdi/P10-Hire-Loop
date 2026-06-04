"use client";
import { authClient } from '@/lib/auth-client';
import { Eye, EyeSlash } from '@gravity-ui/icons';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';

const LoginPage = () => {
    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setError("");

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            const { error } = await authClient.signIn.email({
                email: formData.email,
                password: formData.password,
            });

            if (error) {
                setError(error.message || "Login failed");
                return;
            }

            router.push("/");
            router.refresh();
        } catch {
            setError("Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="min-h-screen bg-black flex items-center justify-center px-4">
            <div className="w-full max-w-md bg-[#161616] border border-white/10 rounded-3xl p-8">
                <h1 className="text-3xl font-bold text-white text-center">
                    Welcome Back
                </h1>

                <p className="text-gray-400 text-center mt-2">
                    Login to your account
                </p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div>
                        <label className="text-sm text-gray-300 mb-2 block">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="john@example.com"
                            className="w-full bg-[#0E0E0E] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#635BFF]"
                        />
                    </div>

                    <div>
                        <label className="text-sm text-gray-300 mb-2 block">
                            Password
                        </label>

                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                required
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="********"
                                className="w-full bg-[#0E0E0E] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#635BFF]"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                            >
                                {showPassword ? (
                                    <EyeSlash className="w-5 h-5" />
                                ) : (
                                    <Eye className="w-5 h-5" />
                                )}
                            </button>
                        </div>
                    </div>

                    {error && (
                        <p className="text-red-500 text-sm">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#635BFF] hover:bg-[#544BE5] transition py-3 rounded-xl text-white font-semibold disabled:opacity-50"
                    >
                        {loading ? "Signing In..." : "Sign In"}
                    </button>
                </form>

                <p className="text-center text-gray-400 mt-6">
                    Don&apos;t have an account?{" "}
                    <Link
                        href="/auth/register"
                        className="text-[#635BFF] font-medium"
                    >
                        Create Account
                    </Link>
                </p>
            </div>
        </section>
    );
}

export default LoginPage;

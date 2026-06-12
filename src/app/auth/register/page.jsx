"use client";

import Link from "next/link";
import { useState } from "react";
import { Eye, EyeSlash } from "@gravity-ui/icons";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { Description, Label, Radio, RadioGroup } from "@heroui/react";

const RegisterPage = () => {
    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [loading, setLoading] = useState(false);

    const [role, setRole] = useState('seeker');

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [error, setError] = useState("");

    const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&]).{8,}$/;

    const handleChange = (e) => {
        setError("");

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const validateForm = () => {
        if (!passwordRegex.test(formData.password)) {
            setError(
                "Password must contain 8+ characters, uppercase, lowercase, number and special character."
            );
            return false;
        }

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match.");
            return false;
        }

        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        try {
            setLoading(true);

            const { error } = await authClient.signUp.email({
                name: formData.name,
                email: formData.email,
                password: formData.password,
                role 
            });

            if (error) {
                setError(error.message || "Registration failed");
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

    const passwordChecks = {
        length: formData.password.length >= 8,
        upper: /[A-Z]/.test(formData.password),
        lower: /[a-z]/.test(formData.password),
        number: /\d/.test(formData.password),
        special: /[@$!%*?#&]/.test(formData.password),
    };

    return (
        <section className="min-h-screen bg-black flex items-center justify-center px-4 py-10">
            <div className="w-full max-w-md bg-[#161616] border border-white/10 rounded-3xl p-8">
                <h1 className="text-3xl font-bold text-white text-center">
                    Create Account
                </h1>

                <p className="text-gray-400 text-center mt-2">
                    Join HireLoop today
                </p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div>
                        <label className="text-sm text-gray-300 mb-2 block">
                            Full Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="John Doe"
                            className="w-full bg-[#0E0E0E] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#635BFF]"
                        />
                    </div>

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

                        {formData.password.length > 0 &&  <div className="mt-3 text-xs space-y-1">
                            <p className={passwordChecks.length ? "text-green-500" : "text-gray-500"}>
                                ✓ Minimum 8 characters
                            </p>

                            <p className={passwordChecks.upper ? "text-green-500" : "text-gray-500"}>
                                ✓ One uppercase letter
                            </p>

                            <p className={passwordChecks.lower ? "text-green-500" : "text-gray-500"}>
                                ✓ One lowercase letter
                            </p>

                            <p className={passwordChecks.number ? "text-green-500" : "text-gray-500"}>
                                ✓ One number
                            </p>

                            <p className={passwordChecks.special ? "text-green-500" : "text-gray-500"}>
                                ✓ One special character
                            </p>
                        </div>}
                    </div>

                    <div>
                        <label className="text-sm text-gray-300 mb-2 block">
                            Confirm Password
                        </label>

                        <div className="relative">
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                name="confirmPassword"
                                required
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="********"
                                className="w-full bg-[#0E0E0E] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#635BFF]"
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    setShowConfirmPassword(!showConfirmPassword)
                                }
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                            >
                                {showConfirmPassword ? (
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

                    <div className="flex flex-col gap-4">
                        <Label className="text-sm text-gray-300 block -mb-2">Select Role</Label>
                        <RadioGroup defaultValue="seeker" name="role" orientation="horizontal" onChange={value => setRole(value)}>
                            <Radio value="seeker">
                                <Radio.Control>
                                    <Radio.Indicator />
                                </Radio.Control>
                                <Radio.Content>
                                    <Label className="text-xs text-gray-50/90 block">Seeker</Label>
                                </Radio.Content>
                            </Radio>
                            <Radio value="recruiter">
                                <Radio.Control>
                                    <Radio.Indicator />
                                </Radio.Control>
                                <Radio.Content>
                                    <Label className="text-xs text-gray-50/90">Rectuiter</Label>
                                </Radio.Content>
                            </Radio>
                        </RadioGroup>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#0095FF] hover:bg-[#007acc] transition py-3 rounded-xl text-white font-semibold disabled:opacity-50"
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>
                </form>

                <p className="text-center text-gray-400 mt-6">
                    Already have an account?{" "}
                    <Link
                        href="/auth/login"
                        className="text-[#007acc] font-medium"
                    >
                        Sign In
                    </Link>
                </p>
            </div>
        </section>
    );
}

export default RegisterPage;

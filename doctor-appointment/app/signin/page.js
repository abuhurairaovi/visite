"use client";
import { useState } from "react";
import Link from "next/link";

export default function SignInPage() {
    const [form, setForm] = useState({
        email: "",
        password: "",
    });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.email || !form.password) {
            alert("সব field পূরণ করো!");
            return;
        }
        setLoading(true);
        await new Promise((res) => setTimeout(res, 1000));
        setLoading(false);
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="bg-white rounded-2xl shadow p-10 text-center max-w-md w-full">
                    <div className="text-6xl mb-4">✅</div>
                    <h2 className="text-2xl font-bold text-green-600 mb-2">
                        Sign In সফল হয়েছে!
                    </h2>
                    <p className="text-gray-600 mb-6">
                        স্বাগতম! আপনি সফলভাবে login করেছেন।
                    </p>
                    <Link
                        href="/"
                        className="block w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition text-center"
                    >
                        Home এ যান
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-10 px-4">
            <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">

                {/* Header */}
                <div className="text-center mb-8">
                    <div className="text-4xl mb-2">🏥</div>
                    <h1 className="text-2xl font-bold text-gray-800">DocCure</h1>
                    <p className="text-gray-500 text-sm mt-1">আপনার account এ login করুন</p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email *
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="example@email.com"
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Password *
                        </label>
                        <input
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder="আপনার password লিখুন"
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>

                    {/* Forgot Password */}
                    <div className="text-right">
                        <Link
                            href="/forgot-password"
                            className="text-blue-600 text-sm hover:underline"
                        >
                            Password ভুলে গেছেন?
                        </Link>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-60"
                    >
                        {loading ? "Signing In..." : "Sign In করুন"}
                    </button>

                </form>

                {/* Divider */}
                <div className="flex items-center my-6">
                    <div className="flex-1 border-t border-gray-200"></div>
                    <span className="px-3 text-gray-400 text-sm">অথবা</span>
                    <div className="flex-1 border-t border-gray-200"></div>
                </div>

                {/* Sign Up Link */}
                <p className="text-center text-sm text-gray-500">
                    নতুন account নেই?{" "}
                    <Link href="/signup" className="text-blue-600 font-medium hover:underline">
                        Sign Up করুন
                    </Link>
                </p>

            </div>
        </div>
    );
}
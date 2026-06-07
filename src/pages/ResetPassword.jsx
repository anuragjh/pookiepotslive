"use client";

import React, { useState } from "react";
import { useSearchParams, useNavigate, Navigate } from "react-router-dom";
import { resetPassword } from "../backend/authService.js";
import { motion } from "framer-motion";
import { Lock, Check, Eye, EyeOff, ShieldAlert, Sparkles, RefreshCw } from "lucide-react";

function ResetPassword() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const token = searchParams.get("code");

    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    if (!token) {
        return <Navigate to="/notfound" replace />;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!newPassword || !confirmPassword) {
            setError("All fields are required");
            return;
        }
        if (newPassword.length < 6) {
            setError("Password must be at least 6 characters");
            return;
        }
        if (newPassword !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        try {
            setLoading(true);
            const res = await resetPassword(token, newPassword);
            setSuccess(res.message || "Password updated successfully");
            setTimeout(() => {
                navigate("/createaccount");
            }, 2500);
        } catch (err) {
            setError(err.response?.data?.message || "Invalid or expired reset link");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-[#E1F324] min-h-screen font-sans selection:bg-black selection:text-[#E1F324] flex flex-col items-center justify-center p-4 sm:p-8 overflow-hidden relative">

            {/* Header Area */}
            <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-center mb-8 sm:mb-12 relative z-10"
            >
                <div className="inline-block bg-black text-white px-6 py-2 mb-4 border-2 border-black font-black uppercase tracking-widest text-xs shadow-[4px_4px_0px_0px_rgba(255,144,232,1)]">
                    Security Update
                </div>
                <h1 className="text-5xl sm:text-7xl font-black uppercase tracking-tighter leading-[0.8] text-black">
                    New <span className="italic underline decoration-[#FF4545] decoration-8">Roots.</span>
                </h1>
            </motion.div>

            {/* Form Card */}
            <div className="w-full max-w-lg relative group">
                <div className="absolute inset-0 bg-black translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 rounded-none" />

                <div className="relative bg-white border-4 border-black p-6 sm:p-10 overflow-hidden">
                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* New Password */}
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-black/60">
                                <Lock size={14} strokeWidth={3} /> New Password
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="••••••••"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    className="w-full p-4 border-4 border-black bg-white font-bold text-lg focus:outline-none focus:bg-[#FF90E8] transition-colors placeholder:opacity-30"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 hover:scale-110 transition-transform"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        {/* Confirm Password */}
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-black/60">
                                <Check size={14} strokeWidth={3} /> Confirm Password
                            </label>
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="••••••••"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="w-full p-4 border-4 border-black bg-white font-bold text-lg focus:outline-none focus:bg-[#30D5C8] transition-colors placeholder:opacity-30"
                            />
                        </div>

                        {/* Status Messages */}
                        {error && (
                            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="p-4 border-4 border-black bg-[#FF4545] text-white font-black uppercase text-sm flex items-center gap-2">
                                <ShieldAlert size={20} strokeWidth={3} /> {error}
                            </motion.div>
                        )}

                        {success && (
                            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="p-4 border-4 border-black bg-black text-[#E1F324] font-black uppercase text-sm flex items-center gap-2">
                                <Sparkles size={20} strokeWidth={3} /> {success}
                            </motion.div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full group bg-black text-white p-6 border-4 border-black font-black uppercase text-xl tracking-widest flex items-center justify-center gap-3 hover:bg-[#FF4545] transition-colors shadow-[8px_8px_0px_0px_rgba(255,144,232,1)] active:translate-x-1 active:translate-y-1 active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>UPDATING <RefreshCw className="animate-spin" size={24} /></>
                            ) : (
                                <>CHANGE PASSWORD <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" /> </>
                            )}
                        </button>
                    </form>
                </div>
            </div>

            {/* Side Branding */}
            <div className="mt-12 text-center">
                <p className="font-bold text-sm uppercase opacity-40">Locked & Secured</p>
            </div>
        </div>
    );
}

const ArrowRight = ({ size, className }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="square"
        strokeLinejoin="miter"
        className={className}
    >
        <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
);

export default ResetPassword;
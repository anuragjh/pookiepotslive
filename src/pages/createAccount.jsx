"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
    User,
    Mail,
    Lock,
    Cpu,
    Eye,
    EyeOff,
    ArrowRight,
    Check
} from "lucide-react";

import { registerUser } from "../backend/authService.js";

const CreateAccount = () => {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [acceptedTerms, setAcceptedTerms] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        deviceId: ""
    });

    const validateForm = () => {
        if (
            !formData.fullName.trim() ||
            !formData.email.trim() ||
            !formData.password.trim() ||
            !formData.confirmPassword.trim() ||
            !formData.deviceId.trim()
        ) {
            setError("All fields are required");
            return false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(formData.email)) {
            setError("Enter valid email");
            return false;
        }

        if (formData.password.length < 8) {
            setError("Password must be at least 8 characters");
            return false;
        }

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match");
            return false;
        }

        if (!acceptedTerms) {
            setError("Accept terms and conditions");
            return false;
        }

        return true;
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        setError("");

        if (!validateForm()) return;

        try {
            setLoading(true);

            await registerUser({
                fullName: formData.fullName,
                email: formData.email,
                password: formData.password,
                deviceId: formData.deviceId
            });

            navigate("/successCreateAccount");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data ||
                "Registration failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-[#E1F324] min-h-screen font-sans selection:bg-black selection:text-[#E1F324] flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 overflow-x-hidden">
            <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-center mb-6 sm:mb-10 w-full max-w-4xl"
            >
                <div className="inline-block bg-black text-white px-4 sm:px-6 py-2 mb-4 border-2 border-black font-black uppercase tracking-widest text-[10px] sm:text-xs md:text-sm shadow-[3px_3px_0px_0px_rgba(255,69,69,1)] sm:shadow-[4px_4px_0px_0px_rgba(255,69,69,1)]">
                    New Pookie Member
                </div>

                <h1 className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] sm:leading-[0.8] text-black break-words">
                    Join The{" "}
                    <span className="italic underline decoration-[#FF4545] decoration-4 sm:decoration-8 underline-offset-4">
                        Club.
                    </span>
                </h1>
            </motion.div>

            <div className="w-full max-w-xl relative group px-2 sm:px-0">
                <div className="absolute inset-0 bg-black translate-x-2 translate-y-2 sm:translate-x-4 sm:translate-y-4 rounded-none" />

                <div className="relative bg-white border-[3px] sm:border-4 border-black p-5 sm:p-8 md:p-12 overflow-hidden">
                    <div className="absolute -top-12 -right-12 w-20 h-20 sm:w-24 sm:h-24 bg-[#FF90E8] rounded-full border-[3px] sm:border-4 border-black opacity-20 group-hover:scale-150 transition-transform duration-700" />

                    <form
                        className="space-y-4 sm:space-y-6"
                        onSubmit={handleRegister}
                    >
                        <div className="space-y-1 sm:space-y-2">
                            <label className="flex items-center gap-2 text-[10px] sm:text-xs font-black uppercase tracking-[0.1em] sm:tracking-[0.2em] text-black/60">
                                <User size={12} strokeWidth={3} /> Full Name
                            </label>

                            <input
                                type="text"
                                value={formData.fullName}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        fullName: e.target.value
                                    })
                                }
                                placeholder="JANE POOKIE"
                                className="w-full p-3 sm:p-4 border-[3px] sm:border-4 border-black bg-white font-bold text-base sm:text-lg focus:outline-none focus:bg-[#E1F324] transition-colors placeholder:opacity-30"
                            />
                        </div>

                        <div className="space-y-1 sm:space-y-2">
                            <label className="flex items-center gap-2 text-[10px] sm:text-xs font-black uppercase tracking-[0.1em] sm:tracking-[0.2em] text-black/60">
                                <Mail size={12} strokeWidth={3} /> Email Address
                            </label>

                            <input
                                type="email"
                                value={formData.email}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        email: e.target.value
                                    })
                                }
                                placeholder="HELLO@POOKIE.IO"
                                className="w-full p-3 sm:p-4 border-[3px] sm:border-4 border-black bg-white font-bold text-base sm:text-lg focus:outline-none focus:bg-[#FF90E8] transition-colors placeholder:opacity-30"
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1 sm:space-y-2">
                                <label className="flex items-center gap-2 text-[10px] sm:text-xs font-black uppercase tracking-[0.1em] sm:tracking-[0.2em] text-black/60">
                                    <Lock size={12} strokeWidth={3} /> Password
                                </label>

                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={formData.password}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                password: e.target.value
                                            })
                                        }
                                        placeholder="••••••••"
                                        className="w-full p-3 sm:p-4 border-[3px] sm:border-4 border-black bg-white font-bold text-base sm:text-lg"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2"
                                    >
                                        {showPassword ? (
                                            <EyeOff size={18} />
                                        ) : (
                                            <Eye size={18} />
                                        )}
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-1 sm:space-y-2">
                                <label className="flex items-center gap-2 text-[10px] sm:text-xs font-black uppercase tracking-[0.1em] sm:tracking-[0.2em] text-black/60">
                                    <Check size={12} strokeWidth={3} /> Retype
                                </label>

                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={formData.confirmPassword}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            confirmPassword: e.target.value
                                        })
                                    }
                                    placeholder="••••••••"
                                    className="w-full p-3 sm:p-4 border-[3px] sm:border-4 border-black bg-white font-bold text-base sm:text-lg"
                                />
                            </div>
                        </div>

                        <div className="space-y-1 sm:space-y-2">
                            <label className="flex items-center gap-2 text-[10px] sm:text-xs font-black uppercase tracking-[0.1em] sm:tracking-[0.2em] text-black/60">
                                <Cpu size={12} strokeWidth={3} /> Device ID
                            </label>

                            <input
                                type="text"
                                value={formData.deviceId}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        deviceId: e.target.value.toUpperCase()
                                    })
                                }
                                placeholder="POOKIE-VX-990"
                                className="w-full p-3 sm:p-4 border-[3px] sm:border-4 border-black bg-[#F3F3F3] font-mono font-bold text-base sm:text-lg uppercase"
                            />
                        </div>

                        <div className="flex items-start sm:items-center gap-3 sm:gap-4 py-2 sm:py-4">
                            <button
                                type="button"
                                onClick={() => setAcceptedTerms(!acceptedTerms)}
                                className={`shrink-0 w-6 h-6 sm:w-8 sm:h-8 border-[3px] sm:border-4 border-black flex items-center justify-center transition-colors ${
                                    acceptedTerms ? "bg-black" : "bg-white"
                                }`}
                            >
                                {acceptedTerms && (
                                    <Check
                                        size={16}
                                        className="text-[#E1F324] sm:w-[20px]"
                                        strokeWidth={4}
                                    />
                                )}
                            </button>

                            <p className="font-black text-[10px] sm:text-sm md:text-base uppercase tracking-tight text-black leading-tight sm:leading-normal">
                                I ACCEPT ALL{" "}
                                <span className="underline decoration-2 underline-offset-2 sm:underline-offset-4 cursor-pointer hover:text-[#FF4545]">
                                    TERMS AND CONDITIONS
                                </span>
                            </p>
                        </div>

                        {error && (
                            <p className="text-red-500 font-black text-sm">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full group bg-black text-white p-4 sm:p-6 border-[3px] sm:border-4 border-black font-black uppercase text-base sm:text-xl tracking-widest flex items-center justify-center gap-3 hover:bg-[#FF4545] transition-colors shadow-[5px_5px_0px_0px_rgba(255,144,232,1)] sm:shadow-[8px_8px_0px_0px_rgba(255,144,232,1)] active:translate-x-1 active:translate-y-1 sm:active:translate-x-2 sm:active:translate-y-2 active:shadow-none"
                        >
                            {loading ? "CREATING..." : "CREATE ACCOUNT"}

                            <ArrowRight
                                size={20}
                                className="sm:w-[24px] group-hover:translate-x-2 transition-transform"
                            />
                        </button>
                    </form>
                </div>
            </div>

            <div className="mt-8 sm:mt-16 w-full overflow-hidden bg-black text-white py-3 sm:py-4 -rotate-1 hidden sm:block">
                <div className="flex whitespace-nowrap animate-marquee">
                    {[...Array(10)].map((_, i) => (
                        <span
                            key={i}
                            className="mx-6 sm:mx-8 font-black uppercase italic text-lg sm:text-2xl"
                        >
                            Secure Access • Data Encrypted • Join The Community •
                        </span>
                    ))}
                </div>
            </div>

            <style jsx global>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-marquee {
                    animation: marquee 30s linear infinite;
                    width: max-content;
                }
            `}</style>
        </div>
    );
};

export default CreateAccount;
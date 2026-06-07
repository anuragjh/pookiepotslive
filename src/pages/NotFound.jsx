"use client";

import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, Search, LifeBuoy, ArrowLeft, Ghost } from "lucide-react";

function NotFound() {
    return (
        <div className="min-h-screen bg-[#E1F324] font-sans selection:bg-black selection:text-[#E1F324] flex flex-col items-center justify-center p-4 md:p-8 overflow-hidden relative">


            <div className="absolute top-10 left-10 md:top-20 md:left-20 rotate-12 opacity-10 pointer-events-none">
                <Ghost size={300} strokeWidth={1} />
            </div>

            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="relative z-10 text-center"
            >

                <div className="inline-block bg-black text-white px-8 py-3 mb-6 border-4 border-black font-black uppercase tracking-[0.3em] text-2xl shadow-[8px_8px_0px_0px_rgba(255,144,232,1)]">
                    Error 404
                </div>


                <h1 className="text-[120px] md:text-[220px] font-black uppercase tracking-tighter leading-[0.7] text-black mb-8">
                    Lost <span className="italic underline decoration-[#FF4545] decoration-[15px] underline-offset-[20px]">Soil.</span>
                </h1>

                <div className="max-w-xl mx-auto space-y-6">
                    <h2 className="text-3xl md:text-5xl font-black uppercase italic bg-white border-4 border-black p-4 inline-block">
                        Page Not Found 🌿
                    </h2>

                    <p className="text-xl md:text-2xl font-bold leading-tight text-black border-l-8 border-black pl-6 py-2 text-left bg-white/50">
                        The plant you're looking for hasn't sprouted yet, or it's been moved to another greenhouse.
                    </p>
                </div>
            </motion.div>


            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-2xl relative z-10">


                <Link to="/" className="group relative">
                    <div className="absolute inset-0 bg-black translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform" />
                    <div className="relative bg-white border-4 border-black p-6 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Home size={32} strokeWidth={3} />
                            <span className="font-black uppercase tracking-widest text-xl">Back Home</span>
                        </div>
                        <ArrowLeft className="rotate-180 group-hover:translate-x-2 transition-transform" />
                    </div>
                </Link>


                <Link to="/support" className="group relative">
                    <div className="absolute inset-0 bg-black translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform" />
                    <div className="relative bg-[#FF90E8] border-4 border-black p-6 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <LifeBuoy size={32} strokeWidth={3} />
                            <span className="font-black uppercase tracking-widest text-xl">Get Help</span>
                        </div>
                        <Search className="group-hover:scale-125 transition-transform" />
                    </div>
                </Link>
            </div>


            <div className="absolute bottom-0 left-0 w-full bg-black py-4 flex overflow-hidden -rotate-1 translate-y-4">
                <div className="flex whitespace-nowrap animate-marquee">
                    {[...Array(10)].map((_, i) => (
                        <span key={i} className="mx-8 font-black uppercase italic text-2xl text-[#E1F324]">
                            404 • WHERE ARE THE PLANTS? • LOST IN THE DIRT • 404 • PAGE MISSING •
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
                    animation: marquee 25s linear infinite;
                    width: max-content;
                }
            `}</style>
        </div>
    );
}

export default NotFound;
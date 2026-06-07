"use client";

import React from 'react';
import { motion } from 'framer-motion';
import {
    CheckCircle,
    Home,
    Smartphone,
    Sparkles,
    HelpCircle,
    ShieldCheck,
    ArrowRight,
    ExternalLink,
    Zap
} from 'lucide-react';
import { Link } from 'react-router-dom';

const SuccessCreateAccount = () => {
    return (
        <div className="bg-white min-h-screen font-sans selection:bg-[#FF90E8] selection:text-black">


            <div className="bg-[#FF90E8] border-b-4 border-black py-16 px-6 flex flex-col items-center text-center">
                <motion.div
                    initial={{ rotate: -10, scale: 0 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="mb-6 bg-black text-[#FF90E8] p-5 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
                >
                    <Sparkles size={64} strokeWidth={3} />
                </motion.div>
                <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter leading-none mb-4 text-black">
                    You're <span className="italic underline decoration-black decoration-8">In.</span>
                </h1>
                <p className="text-xl font-black uppercase tracking-widest text-black flex items-center gap-2">
                    <Zap size={20} fill="black" /> Account Successfully Created
                </p>
            </div>

            <main className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-2 gap-12">


                <section className="space-y-10">
                    <div className="relative group">
                        <div className="absolute inset-0 bg-black translate-x-3 translate-y-3" />
                        <div className="relative bg-white border-4 border-black p-8">
                            <div className="flex items-start gap-4 mb-6">
                                <div className="bg-[#30D5C8] p-3 border-2 border-black text-black">
                                    <CheckCircle size={32} strokeWidth={3} />
                                </div>
                                <div>
                                    <h2 className="text-3xl font-black uppercase tracking-tight mb-2">Profile Synced</h2>
                                    <p className="text-lg font-bold leading-tight opacity-80">
                                        Your Device ID is now linked to your pookie profile. You can now track growth, health, and sunlight in real-time.
                                    </p>
                                </div>
                            </div>

                            <div className="bg-[#E1F324] border-4 border-black p-6 space-y-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                                <p className="text-xl font-black italic flex items-center gap-2 text-black">
                                    <ArrowRight size={24} /> What Next?
                                </p>
                                <p className="font-bold text-lg leading-snug text-black">
                                    Go to your <span className="bg-black text-white px-2 py-0.5">Dashboard</span> to see your plant's current stats or download our mobile app for live push notifications.
                                </p>
                            </div>
                        </div>
                    </div>


                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Link
                            to="/faqs"
                            className="group p-6 border-4 border-black bg-white hover:bg-black hover:text-[#E1F324] transition-all flex items-center justify-between"
                        >
                            <div className="flex items-center gap-3">
                                <HelpCircle size={24} />
                                <span className="font-black uppercase tracking-widest">See FAQs</span>
                            </div>
                            <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                        </Link>

                        <Link
                            to="/policies"
                            className="group p-6 border-4 border-black bg-white hover:bg-black hover:text-[#30D5C8] transition-all flex items-center justify-between"
                        >
                            <div className="flex items-center gap-3">
                                <ShieldCheck size={24} />
                                <span className="font-black uppercase tracking-widest">Policies</span>
                            </div>
                            <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                        </Link>
                    </div>
                </section>


                <section className="space-y-8">
                    <h3 className="text-4xl font-black uppercase tracking-tighter italic">Let's Grow.</h3>


                    <Link to="/" className="block relative group">
                        <div className="absolute inset-0 bg-black translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform" />
                        <div className="relative bg-[#E1F324] border-4 border-black p-8 flex items-center justify-between">
                            <div className="flex items-center gap-6 text-black">
                                <Home size={48} strokeWidth={3} />
                                <div>
                                    <h4 className="text-3xl font-black uppercase leading-none">Go to Home</h4>
                                    <p className="font-bold uppercase text-sm mt-1 opacity-70">Back to the shop</p>
                                </div>
                            </div>
                            <div className="bg-black text-white p-2">
                                <ArrowRight size={24} />
                            </div>
                        </div>
                    </Link>


                    <div className="relative group">
                        <div className="absolute inset-0 bg-black translate-x-2 translate-y-2" />
                        <div className="relative bg-black text-white border-4 border-black p-8 flex flex-col items-start gap-6">
                            <div className="flex items-center gap-6">
                                <Smartphone size={48} strokeWidth={3} className="text-[#FF90E8]" />
                                <div>
                                    <h4 className="text-3xl font-black uppercase leading-none text-white">Get the App</h4>
                                    <p className="font-bold uppercase text-sm mt-1 text-[#FF90E8]">Track your pookies on the go</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 w-full">
                                <button className="border-2 border-white p-3 font-black uppercase text-[10px] sm:text-xs flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-colors">
                                    APP STORE <ExternalLink size={14} />
                                </button>
                                <button className="border-2 border-white p-3 font-black uppercase text-[10px] sm:text-xs flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-colors">
                                    PLAY STORE <ExternalLink size={14} />
                                </button>
                            </div>
                        </div>
                    </div>


                    <div className="border-4 border-dashed border-black p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p className="font-black uppercase text-sm">Join 50k+ Pookie Parents on Instagram</p>
                        <button className="bg-black text-white px-6 py-2 border-2 border-black font-black uppercase text-xs hover:bg-[#FF4545] transition-colors shadow-[4px_4px_0px_0px_rgba(48,213,200,1)] active:shadow-none">
                            Follow Us
                        </button>
                    </div>
                </section>
            </main>


            <footer className="bg-black py-8 px-6 overflow-hidden mt-12 border-t-4 border-black">
                <div className="flex whitespace-nowrap animate-marquee">
                    {[...Array(10)].map((_, i) => (
                        <span key={i} className="text-white mx-8 font-black uppercase italic text-2xl opacity-50 hover:opacity-100 transition-opacity cursor-default">
              Growth Started • Pookie Verified • High Tech • High Nature • No Brown Thumbs •
            </span>
                    ))}
                </div>
            </footer>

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

export default SuccessCreateAccount;
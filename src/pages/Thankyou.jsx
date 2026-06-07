"use client";

import React from 'react';
import { motion } from 'framer-motion';
import {
    CheckCircle2,
    Mail,
    Smartphone,
    UserPlus,
    HelpCircle,
    ShieldCheck,
    ArrowRight,
    ExternalLink
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ThankYou = () => {
    return (
        <div className="bg-white min-h-screen font-sans selection:bg-[#E1F324] selection:text-black">


            <div className="bg-[#E1F324] border-b-4 border-black py-12 px-6 flex flex-col items-center text-center">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="mb-6 bg-black text-[#E1F324] rounded-full p-4 border-4 border-black shadow-[6px_6px_0px_0px_rgba(255,69,69,1)]"
                >
                    <CheckCircle2 size={64} strokeWidth={3} />
                </motion.div>
                <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-4 text-black">
                    Order <span className="italic underline decoration-black decoration-8">Success!</span>
                </h1>
                <p className="text-xl font-bold uppercase tracking-widest text-black">Your pookie is on the way.</p>
            </div>

            <main className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-2 gap-12">


                <section className="space-y-10">
                    <div className="relative group">
                        <div className="absolute inset-0 bg-black translate-x-3 translate-y-3" />
                        <div className="relative bg-white border-4 border-black p-8">
                            <div className="flex items-start gap-4 mb-6">
                                <div className="bg-[#FF4545] p-3 border-2 border-black text-white">
                                    <Mail size={32} strokeWidth={3} />
                                </div>
                                <div>
                                    <h2 className="text-3xl font-black uppercase tracking-tight mb-2">Check Your Inbox</h2>
                                    <p className="text-lg font-bold leading-tight opacity-80">
                                        We've sent a confirmation email to you. An invoice is attached to that email.
                                    </p>
                                </div>
                            </div>

                            <div className="bg-[#E1F324] border-4 border-black p-6 space-y-4">
                                <p className="text-xl font-black italic flex items-center gap-2">
                                    <ArrowRight size={24} /> What Next?
                                </p>
                                <p className="font-bold text-lg leading-snug">
                                    Inside the attached invoice and email, you will find your <span className="bg-black text-white px-2 py-1">Device ID</span>.
                                    You will need this ID to link your hardware and complete your account setup.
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
                            className="group p-6 border-4 border-black bg-white hover:bg-black hover:text-[#FF90E8] transition-all flex items-center justify-between"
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
                    <h3 className="text-4xl font-black uppercase tracking-tighter italic">Ready to start?</h3>


                    <Link to="/createaccount" className="block relative group">
                        <div className="absolute inset-0 bg-black translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform" />
                        <div className="relative bg-[#FF90E8] border-4 border-black p-8 flex items-center justify-between">
                            <div className="flex items-center gap-6">
                                <UserPlus size={48} strokeWidth={3} className="text-black" />
                                <div>
                                    <h4 className="text-3xl font-black uppercase leading-none">Create Account</h4>
                                    <p className="font-bold uppercase text-sm mt-1 opacity-70">Use your Device ID here</p>
                                </div>
                            </div>
                            <div className="bg-black text-white p-2">
                                <ArrowRight size={24} />
                            </div>
                        </div>
                    </Link>


                    <div className="relative group">
                        <div className="absolute inset-0 bg-black translate-x-2 translate-y-2" />
                        <div className="relative bg-black text-white border-4 border-black p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="flex items-center gap-6">
                                <Smartphone size={48} strokeWidth={3} className="text-[#30D5C8]" />
                                <div>
                                    <h4 className="text-3xl font-black uppercase leading-none">Download App</h4>
                                    <p className="font-bold uppercase text-sm mt-1 text-[#30D5C8]">Available on iOS & Android</p>
                                </div>
                            </div>
                            <div className="flex gap-4 w-full md:w-auto">
                                <button className="flex-1 md:flex-none border-2 border-white px-4 py-2 font-black uppercase text-xs flex items-center gap-2 hover:bg-white hover:text-black transition-colors">
                                    APP STORE <ExternalLink size={14} />
                                </button>
                                <button className="flex-1 md:flex-none border-2 border-white px-4 py-2 font-black uppercase text-xs flex items-center gap-2 hover:bg-white hover:text-black transition-colors">
                                    PLAY STORE <ExternalLink size={14} />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="border-l-8 border-[#30D5C8] pl-6 py-4">
                        <p className="font-black italic text-2xl uppercase tracking-tighter">
                            Need immediate help?
                        </p>
                        <p className="font-bold opacity-60 uppercase text-sm">
                            Our botanical experts are available 24/7.
                        </p>
                        <button className="mt-4 bg-black text-white px-6 py-2 border-2 border-black font-black uppercase text-xs hover:bg-[#E1F324] hover:text-black transition-colors">
                            Contact Support
                        </button>
                    </div>
                </section>
            </main>


            <footer className="bg-black py-12 px-6 overflow-hidden">
                <div className="flex whitespace-nowrap animate-marquee opacity-30">
                    {[...Array(10)].map((_, i) => (
                        <span key={i} className="text-[#E1F324] mx-8 font-black uppercase italic text-4xl">
              Thank You • Pookie Life • Green House • No Bots • Real Soil •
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
          animation: marquee 40s linear infinite;
          width: max-content;
        }
      `}</style>
        </div>
    );
};

export default ThankYou;
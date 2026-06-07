"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Send,
    Phone,
    Mail,
    MapPin,
    MessageSquare,
    ThumbsUp,
    AlertCircle,
    ArrowRight,
    ArrowLeft
} from 'lucide-react';

const support = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const feedback = [
        {
            name: "Jessica V.",
            handle: "jess_plants",
            quote: "The support team is incredible. I had a wilting Monstera and they literally hopped on a call to help me save it. Best service ever!",
            color: "#FF90E8",
            image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica"
        },
        {
            name: "Mark T.",
            handle: "marky_mark",
            quote: "I submitted a complaint about a broken pot and had a tracking number for a replacement in 15 minutes. No bot loops!",
            color: "#E1F324",
            image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mark"
        },
        {
            name: "Lila K.",
            handle: "lila_leaf",
            quote: "I love that they actually listen to feedback. I suggested a new packaging style and they actually implemented it!",
            color: "#30D5C8",
            image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lila"
        }
    ];

    const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % feedback.length);
    const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + feedback.length) % feedback.length);

    return (
        <div className="bg-white min-h-screen font-sans selection:bg-[#FF4545] selection:text-white">


            <header className="border-b-4 border-black bg-[#E1F324] py-16 px-6 overflow-hidden">
                <div className="max-w-6xl mx-auto text-center relative">
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="inline-block bg-black text-white px-4 py-1 mb-6 font-black uppercase text-sm tracking-[0.2em]"
                    >
                        Help Center
                    </motion.div>
                    <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter leading-[0.8] mb-4">
                        We're All <span className="italic underline">Ears.</span>
                    </h1>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-20">


                <section className="lg:col-span-7">
                    <div className="relative group">
                        <div className="absolute inset-0 bg-black translate-x-3 translate-y-3" />
                        <div className="relative bg-white border-4 border-black p-8 md:p-12">
                            <div className="flex items-center gap-4 mb-8">
                                <AlertCircle size={40} className="text-[#FF4545]" strokeWidth={3} />
                                <h2 className="text-4xl font-black uppercase tracking-tighter italic">Submit a Complaint</h2>
                            </div>

                            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                <div className="space-y-2">
                                    <label className="text-sm font-black uppercase tracking-widest">Full Name</label>
                                    <input
                                        type="text"
                                        placeholder="Pookie Parent"
                                        className="w-full p-4 border-4 border-black font-bold text-lg focus:outline-none focus:bg-[#E1F324] transition-colors placeholder:opacity-30"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-black uppercase tracking-widest">Email Address</label>
                                    <input
                                        type="email"
                                        placeholder="hello@pookie.com"
                                        className="w-full p-4 border-4 border-black font-bold text-lg focus:outline-none focus:bg-[#FF90E8] transition-colors placeholder:opacity-30"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-black uppercase tracking-widest">Description of Issue</label>
                                    <textarea
                                        rows={5}
                                        placeholder="Tell us what went wrong..."
                                        className="w-full p-4 border-4 border-black font-bold text-lg focus:outline-none focus:bg-black focus:text-white transition-colors placeholder:opacity-30"
                                    />
                                </div>
                                <button className="w-full group bg-[#FF4545] text-white p-6 border-4 border-black font-black uppercase text-xl tracking-widest flex items-center justify-center gap-3 hover:translate-x-1 hover:translate-y-1 transition-transform shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-2 active:translate-y-2">
                                    Send Complaint <Send size={24} className="group-hover:rotate-12 transition-transform" />
                                </button>
                            </form>
                        </div>
                    </div>
                </section>


                <section className="lg:col-span-5 space-y-10">
                    <div className="space-y-8">
                        <h2 className="text-5xl font-black uppercase tracking-tighter leading-none italic">
                            The <span className="text-[#30D5C8]">Direct</span> Lines.
                        </h2>

                        <div className="space-y-4">

                            <div className="flex items-center gap-6 p-6 border-4 border-black bg-white hover:bg-[#E1F324] transition-colors group cursor-pointer">
                                <div className="p-4 bg-black text-white group-hover:scale-110 transition-transform">
                                    <Phone size={28} />
                                </div>
                                <div>
                                    <p className="text-xs font-black uppercase opacity-50">Call Us</p>
                                    <p className="text-xl font-black">+1 (888) POOKIE-99</p>
                                </div>
                            </div>


                            <div className="flex items-center gap-6 p-6 border-4 border-black bg-white hover:bg-[#FF90E8] transition-colors group cursor-pointer">
                                <div className="p-4 bg-black text-white group-hover:scale-110 transition-transform">
                                    <Mail size={28} />
                                </div>
                                <div>
                                    <p className="text-xs font-black uppercase opacity-50">Mail Us</p>
                                    <p className="text-xl font-black">help@pookieshop.io</p>
                                </div>
                            </div>


                            <div className="flex items-center gap-6 p-6 border-4 border-black bg-white hover:bg-[#30D5C8] transition-colors group cursor-pointer">
                                <div className="p-4 bg-black text-white group-hover:scale-110 transition-transform">
                                    <MapPin size={28} />
                                </div>
                                <div>
                                    <p className="text-xs font-black uppercase opacity-50">Visit The Greenhouse</p>
                                    <p className="text-xl font-black">420 Chlorophyll Way, CA</p>
                                </div>
                            </div>
                        </div>
                    </div>


                    <div className="bg-black text-white p-8 border-4 border-black shadow-[8px_8px_0px_0px_rgba(225,243,36,1)]">
                        <h3 className="text-3xl font-black uppercase italic mb-4">Fastest Response?</h3>
                        <p className="font-bold opacity-70 mb-6 leading-tight">We're chronically online. Send us a DM on Instagram and our social team will probably reply before you can finish your coffee.</p>
                        <button className="flex items-center gap-2 text-[#E1F324] font-black uppercase tracking-widest text-sm group">
                            Follow @PookiePlants <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                        </button>
                    </div>
                </section>
            </main>


            <section
                className="w-full transition-colors duration-500 border-y-4 border-black"
                style={{ backgroundColor: feedback[currentIndex].color }}
            >
                <div className="max-w-[1440px] mx-auto min-h-[500px] flex items-center relative px-4 py-20">

                    <button onClick={prevSlide} className="absolute left-4 md:left-8 z-30 p-2 hover:scale-110 transition-transform">
                        <ArrowLeft size={32} />
                    </button>
                    <button onClick={nextSlide} className="absolute right-4 md:right-8 z-30 p-2 hover:scale-110 transition-transform">
                        <ArrowRight size={32} />
                    </button>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center w-full px-8 md:px-24">

                        <div className="flex justify-center lg:justify-end relative">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentIndex}
                                    initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
                                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                    exit={{ opacity: 0, scale: 0.9, rotate: 5 }}
                                    className="relative w-[280px] h-[280px] md:w-[400px] md:h-[400px]"
                                >

                                    <div className="absolute inset-0 z-0">
                                        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full fill-black opacity-20">
                                            <path d="M45.1,-63.2C58.1,-56.3,68.2,-43,73.5,-28.1C78.8,-13.2,79.2,3.3,74.5,17.9C69.8,32.4,59.9,45,47.4,54.1C34.9,63.2,19.9,68.9,4.4,68.2C-11.1,67.5,-27.1,60.5,-40.4,50.7C-53.7,40.9,-64.3,28.3,-69.1,13.8C-73.9,-0.7,-72.9,-17.1,-65.8,-30.9C-58.7,-44.7,-45.5,-55.9,-31.6,-62.4C-17.7,-68.9,-3,-70.7,11.2,-68.9C25.4,-67.1,32.1,-70.1,45.1,-63.2Z" transform="translate(100 100)" />
                                        </svg>
                                    </div>
                                    <div className="relative z-10 w-full h-full p-4">
                                        <div className="w-full h-full overflow-hidden border-4 border-black bg-white rounded-[40%_20%_50%_30%] shadow-[12px_12px_0px_0px_rgba(0,0,0,0.1)]">
                                            <img
                                                src={feedback[currentIndex].image}
                                                alt={feedback[currentIndex].name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    </div>

                                    <div className="absolute bottom-[10%] left-0 z-20 bg-white border-2 border-black rounded-full px-4 py-2 flex items-center gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                                        <ThumbsUp size={16} className="text-[#FF4545]" />
                                        <span className="font-black text-sm text-black">
                                            @{feedback[currentIndex].handle}
                                        </span>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>


                        <div className="text-left space-y-6">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentIndex}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                >
                                    <h2 className="text-2xl md:text-5xl font-black leading-[1.1] text-black italic">
                                        "{feedback[currentIndex].quote}"
                                    </h2>
                                    <div className="mt-6">
                                        <p className="text-lg font-black uppercase tracking-tighter">
                                            {feedback[currentIndex].name}
                                        </p>
                                        <p className="text-sm font-bold opacity-60 uppercase">Verified Pookie Owner</p>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>


                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3">
                        {feedback.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setCurrentIndex(idx)}
                                className={`w-3.5 h-3.5 rounded-full border-2 border-black transition-all ${currentIndex === idx ? 'bg-black scale-125' : 'bg-transparent'}`}
                            />
                        ))}
                    </div>
                </div>
            </section>


            <footer className="bg-black py-12 px-6 text-center">
                <p className="text-[#E1F324] text-xl font-bold uppercase tracking-widest flex items-center justify-center gap-4">
                    <MessageSquare size={24} /> Need something else? Just scream into the void (or email us).
                </p>
            </footer>
        </div>
    );
};

export default support;
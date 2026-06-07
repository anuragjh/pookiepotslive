"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle, MessageCircle, ArrowRight } from 'lucide-react';



const faq = () => {
    const [activeId, setActiveId] = useState(null);

    const faqs = [
        { id: 1, question: "How do I care for my new pookie?", answer: "Every plant comes with a specific care card. Generally, keep them in indirect light and don't drown them." },
        { id: 2, question: "Do you ship internationally?", answer: "Currently, we only ship within the continental US. Plants don't like long plane rides without a passport." },
        { id: 3, question: "What is your return policy?", answer: "If your plant arrives looking like it went through a blender, send us a photo within 24 hours for a replacement." },
        { id: 4, question: "Are your pots eco-friendly?", answer: "Yes! Our signature Pookiepots are made from recycled materials and are 100% biodegradable." },
        { id: 5, question: "Can I cancel my subscription?", answer: "Easily. You can pause or cancel from your dashboard anytime. No strings attached." },
        { id: 6, question: "Why is my Monstera crying?", answer: "It's called guttation! Your plant isn't sad; it's just sweating off excess water." },
        { id: 7, question: "Do you offer wholesale?", answer: "We do! Hit up our support email for bulk pricing that won't break the bank." },
        { id: 8, question: "Is the 'Pink Princess' pink?", answer: "Yes, but every plant is unique. It's a genetic lottery, baby!" }
    ];

    return (
        <section className="w-full bg-[#E1F324] min-h-screen font-sans selection:bg-black selection:text-[#E1F324] overflow-x-hidden">

            <div className="border-b-4 border-black bg-black text-white py-12 md:py-20 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ rotate: -2 }}
                        animate={{ rotate: 0 }}
                        className="inline-block bg-[#FF4545] border-2 border-white px-4 py-1 mb-6"
                    >
                        <p className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em]">Got Questions?</p>
                    </motion.div>
                    <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85] mb-6">
                        The <span className="text-[#FF90E8] italic">Knowledge</span> Base.
                    </h1>
                </div>
            </div>


            <div className="max-w-4xl mx-auto px-4 md:px-6 py-12 md:py-20">
                <div className="space-y-4 md:space-y-6">
                    {faqs.map((faq) => {
                        const isOpen = activeId === faq.id;
                        return (
                            <div key={faq.id} className="relative group">
                                <div className="absolute inset-0 bg-black translate-x-1 translate-y-1 md:translate-x-2 md:translate-y-2 transition-transform" />
                                <div className="relative border-4 border-black bg-white">
                                    <button
                                        onClick={() => setActiveId(isOpen ? null : faq.id)}
                                        className="w-full flex items-center justify-between p-4 md:p-6 text-left"
                                    >
                                        <span className="text-lg md:text-2xl font-black uppercase tracking-tight pr-4">
                                            {faq.question}
                                        </span>
                                        <div className={`shrink-0 p-1 md:p-2 border-2 border-black transition-colors ${isOpen ? 'bg-[#FF90E8]' : 'bg-white'}`}>
                                            {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                                        </div>
                                    </button>
                                    <AnimatePresence>
                                        {isOpen && (
                                            <motion.div
                                                initial={{ height: 0 }}
                                                animate={{ height: "auto" }}
                                                exit={{ height: 0 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="p-4 md:p-6 pt-0 border-t-2 border-black/10">
                                                    <p className="text-base md:text-lg font-bold leading-tight text-black/70">
                                                        {faq.answer}
                                                    </p>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        );
                    })}
                </div>


                <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    <div className="border-4 border-black bg-black text-white p-6 md:p-8 shadow-[6px_6px_0px_0px_rgba(255,69,69,1)]">
                        <HelpCircle className="mb-4 text-[#E1F324]" size={32} />
                        <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tighter mb-2">Still Stuck?</h3>
                        <button className="w-full py-3 md:py-4 bg-[#E1F324] text-black font-black uppercase text-sm border-2 border-black hover:bg-white transition-colors flex items-center justify-center gap-2">
                            Email Us <ArrowRight size={16} />
                        </button>
                    </div>
                    <div className="border-4 border-black bg-white p-6 md:p-8 shadow-[6px_6px_0px_0px_rgba(255,144,232,1)]">
                        <MessageCircle className="mb-4 text-[#FF4545]" size={32} />
                        <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tighter mb-2">Live Chat</h3>
                        <button className="w-full py-3 md:py-4 bg-black text-white font-black uppercase text-sm border-2 border-black hover:bg-[#FF4545] transition-colors flex items-center justify-center gap-2">
                            Start Chat <ArrowRight size={16} />
                        </button>
                    </div>
                </div>
            </div>


            <div className="border-t-4 border-black bg-white py-6 md:py-10 overflow-hidden w-full">
                <div className="flex whitespace-nowrap animate-marquee">

                    {[...Array(2)].map((_, groupIdx) => (
                        <div key={groupIdx} className="flex">
                            {[...Array(5)].map((_, i) => (
                                <span key={i} className="text-3xl md:text-5xl font-black uppercase italic mx-4 md:mx-10 text-black/10">
                                    Answers are free • Questions are better •
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default faq;
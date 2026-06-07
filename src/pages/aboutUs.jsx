"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Target, Rocket, Zap } from 'lucide-react';

const AboutUs = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const team = [
        {
            name: "Alex 'Leafy' Chen",
            role: "Founder & Plant Parent",
            handle: "leafypookie",
            quote: "I love Pookies because it can't be any simpler. I find a plant, set a price, and start selling joy. The money lands in my account and more plants land in the world.",
            color: "#FF90E8",
            image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex"
        },
        {
            name: "Sarah Bloom",
            role: "Chief Botanist",
            handle: "sarahgrow",
            quote: "Moving fast means experimenting with new hybrids. This platform allows me to quickly share my rare findings without the headache of managing a physical shop.",
            color: "#E1F324",
            image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
        },
        {
            name: "Jordan Moss",
            role: "Logistics Wizard",
            handle: "mossman",
            quote: "I like to break the mold of traditional shipping. We experiment with biodegradable packaging daily, ensuring every pookie arrives in perfect condition.",
            color: "#FF4545",
            image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan"
        },
        {
            name: "Mika Fern",
            role: "Customer Happiness",
            handle: "fernfriend",
            quote: "Scaling empathy is hard, but our tools make it easy to talk to every customer like they're our only neighbor. It's about community, not just commerce.",
            color: "#30D5C8",
            image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mika"
        }
    ];

    const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % team.length);
    const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + team.length) % team.length);

    return (
        <div className="bg-white min-h-screen font-sans overflow-x-hidden">


            <section className="border-b-4 border-black py-20 px-6">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <motion.div
                            initial={{ x: -20, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            className="inline-block bg-[#E1F324] border-2 border-black px-4 py-1 mb-4 font-black uppercase text-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                        >
                            Our Vision
                        </motion.div>
                        <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85] mb-8">
                            Plants for <span className="text-[#FF4545] italic">Everyone.</span>
                        </h1>
                        <p className="text-xl font-bold leading-tight border-l-4 border-black pl-6">
                            We believe a home without a pookie is just a box. Our vision is to digitize the nursery experience while keeping the dirt under our fingernails.
                        </p>
                    </div>
                    <div className="relative group">
                        <div className="absolute inset-0 bg-black translate-x-4 translate-y-4 rounded-3xl" />
                        <div className="relative bg-[#FF90E8] border-4 border-black p-8 rounded-3xl flex flex-col items-center text-center">
                            <Target size={80} strokeWidth={3} className="mb-4" />
                            <p className="text-2xl font-black uppercase italic">To be the #1 destination for rare & happy pookies by 2027.</p>
                        </div>
                    </div>
                </div>
            </section>


            <section
                className="relative w-full transition-colors duration-500 border-b-4 border-black"
                style={{ backgroundColor: team[currentIndex].color }}
            >
                <div className="max-w-[1440px] mx-auto min-h-[500px] md:min-h-[700px] flex items-center relative px-4 py-12">


                    <button
                        onClick={prevSlide}
                        className="absolute left-4 md:left-8 z-30 p-2 transition-transform active:scale-90"
                    >
                        <ArrowLeft size={32} className="text-black" />
                    </button>
                    <button
                        onClick={nextSlide}
                        className="absolute right-4 md:right-8 z-30 p-2 transition-transform active:scale-90"
                    >
                        <ArrowRight size={32} className="text-black" />
                    </button>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center w-full px-12 md:px-24">


                        <div className="flex justify-center lg:justify-end relative">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentIndex}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px]"
                                >

                                    <div className="absolute inset-0 z-0">
                                        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full fill-black opacity-20">
                                            <path d="M42.7,-60.2C55.3,-53.4,65.5,-41.2,71.2,-27.3C76.9,-13.4,78.1,2.2,74.1,16.4C70.1,30.6,60.9,43.4,49.1,53.2C37.3,63,22.9,69.8,7.6,71.1C-7.7,72.4,-23.9,68.2,-37.8,60.1C-51.7,52,-63.3,40.1,-69.5,25.9C-75.7,11.7,-76.5,-4.8,-71.8,-19.4C-67.1,-34.1,-56.9,-46.9,-44.2,-53.8C-31.5,-60.7,-16.3,-61.7,-0.5,-61.1C15.3,-60.5,30.1,-67,42.7,-60.2Z" transform="translate(100 100)" />
                                        </svg>
                                    </div>


                                    <div className="relative z-10 w-full h-full p-8">
                                        <div className="w-full h-full overflow-hidden border-4 border-black bg-white rounded-[20%_40%_30%_50%] shadow-[8px_8px_0px_0px_rgba(0,0,0,0.15)]">
                                            <img
                                                src={team[currentIndex].image}
                                                alt={team[currentIndex].name}
                                                className="w-full h-full object-cover scale-110"
                                            />
                                        </div>
                                    </div>


                                    <div className="absolute bottom-[15%] left-0 z-20 bg-white border-2 border-black rounded-full px-3 py-1.5 flex items-center gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                                        <div className="w-6 h-6 bg-[#FF90E8] rounded-full border border-black flex items-center justify-center text-black font-black text-[10px]">
                                            G
                                        </div>
                                        <span className="font-bold text-[13px] text-black pr-2 tracking-tight">
                                            {team[currentIndex].handle}
                                        </span>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>


                        <div className="text-left space-y-8 lg:max-w-xl">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentIndex}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                >
                                    <h2 className="text-2xl md:text-4xl font-medium leading-[1.3] text-black mb-8">
                                        "{team[currentIndex].quote}"
                                    </h2>
                                    <div>
                                        <p className="text-sm md:text-base font-bold text-black opacity-80 uppercase tracking-tight">
                                            {team[currentIndex].name} sells {team[currentIndex].role.toLowerCase()}
                                        </p>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>


                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
                        {team.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setCurrentIndex(idx)}
                                className={`w-3.5 h-3.5 rounded-full border-2 border-black transition-all ${currentIndex === idx ? 'bg-black' : 'bg-transparent'}`}
                            />
                        ))}
                    </div>
                </div>
            </section>


            <section className="py-20 px-6 bg-[#111] text-white">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
                        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none">
                            The <span className="text-[#E1F324]">Roadmap.</span>
                        </h2>
                        <p className="text-xl font-bold opacity-50 uppercase tracking-widest">v2.0 Loading...</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-4 border-white">
                        <div className="p-8 border-b-4 md:border-b-0 md:border-r-4 border-white hover:bg-[#FF4545] transition-colors group">
                            <Zap size={48} className="mb-6 text-[#E1F324] group-hover:text-white" />
                            <h3 className="text-2xl font-black uppercase mb-4">Pookie AI</h3>
                            <p className="font-bold opacity-70">A custom AI health-check tool to diagnose your plants via photo in real-time.</p>
                        </div>
                        <div className="p-8 border-b-4 md:border-b-0 md:border-r-4 border-white hover:bg-[#FF90E8] transition-colors group">
                            <Rocket size={48} className="mb-6 text-[#E1F324] group-hover:text-white" />
                            <h3 className="text-2xl font-black uppercase mb-4">Worldwide</h3>
                            <p className="font-bold opacity-70">Opening our first micro-hubs in London and Tokyo for lightning-fast delivery.</p>
                        </div>
                        <div className="p-8 hover:bg-[#30D5C8] transition-colors group">
                            <Target size={48} className="mb-6 text-[#E1F324] group-hover:text-white" />
                            <h3 className="text-2xl font-black uppercase mb-4">Eco-Pots</h3>
                            <p className="font-bold opacity-70">Launching a line of 3D-printed pots made entirely from ocean-bound plastic.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutUs;
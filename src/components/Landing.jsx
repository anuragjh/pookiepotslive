import React from "react";
import { useNavigate } from "react-router-dom";
import phoneDeno from "../assets/phone_deno.png";
import { MorphingText } from "./ui-stuff/morphing-text.js";

const texts = [
    "Bring",
    "Your",
    "Home",
    "To",
    "Life",
    "!!",
];

const Landing = () => {
    const navigate = useNavigate();

    return (
        <section>
            <div className="relative py-12 bg-[#FFFFEFE5] overflow-hidden sm:py-16 lg:py-20">
                <div className="relative px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
                    <div className="max-w-6xl mx-auto">
                        <div className="grid items-center grid-cols-1 gap-y-12 lg:grid-cols-2 gap-x-16 xl:gap-x-24">

                            <div className="max-w-lg mx-auto text-center lg:max-w-none lg:mx-0 lg:order-2 lg:text-left">
                                <p className="text-base font-mono font-medium text-gray-600 uppercase tracking-widest">
                                    Premium Indoor Plants
                                </p>

                                <br />
                                <br />

                                <MorphingText texts={texts} className="lg:mx-0 lg:text-left" />

                                <div className="mt-10 lg:mt-14">
                                    <p className="text-lg font-mono text-gray-700">
                                        Elevate your space with our curated collection of rare,
                                        healthy, and beautiful plant pets.
                                    </p>

                                    <div className="mt-8">
                                        <div className="relative inline-block group cursor-pointer">

                                            <div className="absolute inset-0 translate-x-2 translate-y-2 bg-[#ff4545] border border-black rounded-lg transition-transform group-hover:translate-x-0 group-hover:translate-y-0"></div>

                                            <div className="absolute inset-0 translate-x-1 translate-y-1 bg-[#fff500] border border-black rounded-lg transition-transform group-hover:translate-x-0 group-hover:translate-y-0"></div>

                                            <button
                                                onClick={() => navigate("/shop")}
                                                className="relative px-10 py-4 bg-black border-2 border-black text-white font-black text-xl uppercase tracking-tighter rounded-lg transition-transform group-active:scale-95"
                                            >
                                                Get Started
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>


                            <div className="relative lg:order-1">
                                <div className="absolute -inset-24">
                                    <img
                                        className="w-full h-full"
                                        src="https://cdn.rareblocks.xyz/collection/clarity-ecommerce/images/hero/3/text-pattern.png"
                                        alt=""
                                    />
                                </div>

                                <div className="relative">
                                    <img
                                        className="w-full max-w-xs mx-auto xl:max-w-sm"
                                        src={phoneDeno}
                                        alt="Plant Pet"
                                    />
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Landing;
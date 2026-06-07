"use client";

import { PointerHighlight } from "./ui-stuff/pointer-highlight.jsx";

export function PointerHighlightDemo() {
    return (
        <div className="mx-auto max-w-2xl py-20 px-4">
            <div className="relative border-4 border-black bg-white p-8 md:p-12 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] group">
                <div className="absolute -top-5 -left-5 bg-[#FFD300] border-2 border-black px-3 py-1 text-xs font-black uppercase tracking-widest rotate-[-2deg]">
                    #Pookiepots
                </div>

                <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-[0.9] text-black">
                    The best way to <br />
                    <span className="text-[#FF4545] italic">make</span> your{" "}
                    <PointerHighlight
                        className="bg-[#2EB1A5] text-black px-2 cursor-none"
                    >
                        <span className="relative z-10">home lively.</span>
                    </PointerHighlight>
                </h2>

                <div className="absolute bottom-0 right-0 w-16 h-16 bg-[#FF00FF]/10 border-l-2 border-t-2 border-black hidden md:block" />
            </div>
        </div>
    );
}
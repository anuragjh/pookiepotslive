"use client";

import { Tabs } from "./ui-stuff/tabs.jsx";
import watering from "../assets/features/watering.png";
import communicate from "../assets/features/communicate.png";
import sunshine from "../assets/features/sunshine.png";


export function TabsDemo() {
    const tabs = [
        {
            title: "Sunshine",
            value: "sunshine",
            content: (
                <TabWrapper bgColor="bg-[#FF00FF]" textColor="text-black" title="The Goods" tag="01">
                    <p className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tighter italic leading-[0.9]">
                        Runs on Pure  <br/> Sunshine.
                    </p>
                    <DummyContent src = {sunshine} />
                </TabWrapper>
            ),
        },
        {
            title: "Watering",
            value: "Watering",
            content: (
                <TabWrapper bgColor="bg-[#2EB1A5]" textColor="text-white" title="The Grind" tag="02">
                    <p className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tighter leading-[0.9]">
                        No Forgetting <br/> Watering Again.
                    </p>
                    <DummyContent src = {watering} />
                </TabWrapper>
            ),
        },
        {
            title: "Communicate",
            value: "Communicate",
            content: (
                <TabWrapper bgColor="bg-[#FFD300]" textColor="text-black" title="The Lab" tag="03">
                    <p className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tighter italic leading-[0.9]">
                        Talk to <br/> your Pookies.
                    </p>
                    <DummyContent src= {communicate} />
                </TabWrapper>
            ),
        },
        {
            title: "Portable",
            value: "Portable",
            content: (
                <TabWrapper bgColor="bg-[#6C5CE7]" textColor="text-black" title="The Vault" tag="04">
                    <p className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tighter leading-[0.9]">
                        Take your <br/> Pookies Anywhere .
                    </p>
                    <DummyContent src="/api/placeholder/800/600" />
                </TabWrapper>
            ),
        },
    ];

    return (
        <div className="min-h-[40rem] md:h-[35rem] [perspective:1000px] relative flex flex-col max-w-6xl mx-auto w-full items-start justify-start my-8 md:my-12 px-4">
            <div className="mb-4 md:mb-6">
                <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter text-black leading-none">
                    Features so <span className="text-[#FF4545] italic">Unique.</span>
                </h2>
            </div>

            <Tabs
                tabs={tabs}
                containerClassName="mb-6 flex-wrap justify-start gap-2"


                activeTabClassName="bg-black text-white"


                tabClassName="font-black uppercase tracking-widest text-[10px] sm:text-xs md:text-sm
    border-2 border-black px-3 py-1 md:px-5 md:py-1.5
    bg-[#FF4545] text-white hover:bg-[#FFD300] hover:text-black transition-colors"
            />
        </div>
    );
}

const TabWrapper = ({ children, bgColor, textColor, title, tag }) => (
    <div className={`w-full overflow-hidden relative h-[580px] min-h-[530px] md:min-h-[580px] border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] md:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-5 md:p-8 ${bgColor} ${textColor}`}>
        <div className="flex justify-between items-start mb-4 md:mb-5">
            <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] bg-black text-white px-2 py-0.5">
                {title}
            </span>
            <span className="text-3xl md:text-5xl font-black opacity-20 leading-none">{tag}</span>
        </div>
        <div className="relative z-10">
            {children}
        </div>

        <div className="absolute top-0 right-0 w-16 h-16 md:w-24 md:h-24 bg-black/5 -rotate-12 translate-x-8 -translate-y-8 border-4 border-black hidden sm:block" />
    </div>
);

const DummyContent = ({ src }) => {
    return (
        <div className="mt-4 md:mt-5 relative group cursor-pointer w-full">
            <div className="absolute inset-0 bg-black translate-x-1.5 translate-y-1.5 md:translate-x-2 md:translate-y-2 transition-transform group-hover:translate-x-0 group-hover:translate-y-0" />

            <div className="relative overflow-hidden border-2 md:border-4 border-black bg-white">
                <img
                    src={src}
                    alt="showcase"
                   className="relative object-top h-[260px] sm:h-[300px] md:h-[360px] w-full  hover:grayscale-0 transition-all duration-500 transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#FFD300]/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </div>

            <div className="absolute bottom-2 left-2 md:bottom-3 md:left-3 bg-black text-white px-2 py-1 text-[9px] md:text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                View Project ↗
            </div>
        </div>
    );
};
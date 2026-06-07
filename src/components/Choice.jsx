import React from "react";

const Choice = () => {
    return (
        <section className="w-full font-sans selection:bg-black selection:text-[#FFD300]">

            <div className="relative bg-white border-t border-black pt-20 pb-16 px-6 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-24 bg-[#E1F324] -translate-y-12 border-b border-black"></div>


                <div className="absolute top-8 left-10 w-20 h-20 border-2 border-black bg-white -rotate-12 flex flex-col p-2 gap-1 hidden md:flex opacity-20 lg:opacity-100">
                    <div className="w-full h-1 bg-black/10"></div>
                    <div className="w-full h-1 bg-black/10"></div>
                    <div className="w-full h-1 bg-black/10 text-right font-black text-xs">$</div>
                </div>
                <div className="absolute top-8 right-10 w-20 h-20 border-2 border-black bg-white rotate-12 flex flex-col p-2 gap-1 hidden md:flex opacity-20 lg:opacity-100">
                    <div className="w-full h-1 bg-black/10"></div>
                    <div className="w-1/2 h-1 bg-black/10 self-end"></div>
                    <div className="w-full h-1 bg-black/10 text-left font-black text-xs">£</div>
                </div>

                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <p className="text-sm font-bold uppercase tracking-tight mb-4">Simply Pookie-fied</p>
                    <h2 className="text-5xl md:text-7xl font-black text-black mb-6 tracking-tight leading-[0.9]">
                        Your pot, your friend
                    </h2>
                    <p className="text-xl md:text-2xl font-medium text-black max-w-2xl mx-auto leading-relaxed">
                        Pookiepots make small and smart personalized plants. 'Cause it talks to you.
                    </p>
                </div>
            </div>


            <div className="flex flex-col lg:flex-row border-t border-black">


                <div className="w-full lg:w-1/2 bg-black text-[#FFD300] p-12 lg:p-24 flex flex-col justify-center gap-16 border-b lg:border-b-0 lg:border-r border-black">
                    <div className="space-y-4">
                        <h3 className="text-3xl md:text-5xl font-black leading-none">Create a Bond</h3>
                        <p className="text-white text-lg md:text-xl font-medium max-w-sm opacity-90">
                            Bond with a Plant? Yes, as it is smart and can communicate with you.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-3xl md:text-5xl font-black leading-none">Smart Plant</h3>
                        <p className="text-white text-lg md:text-xl font-medium max-w-sm opacity-90">
                            Just a Plant? It's smart, can do it's own work, 'cause it is designed that way.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-3xl md:text-5xl font-black leading-none">The Aesthetics</h3>
                        <p className="text-white text-lg md:text-xl font-medium max-w-sm opacity-90">
                            Plants so cute they make your room and mood 10 on 10.
                        </p>
                    </div>
                </div>

                <div className="w-full lg:w-1/2 bg-[#FFD300] flex items-center justify-center p-6 sm:p-12 lg:p-0 min-h-[220px] lg:min-h-[400px] overflow-hidden">
                   <img
                        src="https://assets.gumroad.com/assets/features/features-4-c5a1a7083e5fdb7982278ac16962d7ff7d144f8b7da41cda7bbf94c612e5af12.svg"
                        alt="Gumroad customization options showcase"
                        className="w-full  object-contain lg:object-cover max-w-[600px] lg:max-w-none"
                    />
                </div>
            </div>

            <div className="w-full h-10 bg-[#FF00FF] border-t-2 border-black"></div>
        </section>
    );
};

export default Choice;
import { cn } from "../libs/utils.js";
import {
    IconAdjustmentsBolt,
    IconCloud,
    IconCurrencyDollar,
    IconEaseInOut,
    IconHeart,
    IconHelp,
    IconRouteAltLeft,
    IconTerminal2,
} from "@tabler/icons-react";

export function FeaturesSectionDemo() {
    const features = [
        {
            title: "Knows First",
            description: "It listens not to you to your plant.Every signal,every change,quietly understood.",
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                       stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                       className="icon icon-tabler icons-tabler-outline icon-tabler-plant">
                <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                <path d="M7 15h10v4a2 2 0 0 1 -2 2h-6a2 2 0 0 1 -2 -2v-4"/>
                <path d="M12 9a6 6 0 0 0 -6 -6h-3v2a6 6 0 0 0 6 6h3"/>
                <path d="M12 11a6 6 0 0 1 6 -6h3v1a6 6 0 0 1 -6 6h-3"/>
                <path d="M12 15l0 -6"/>
            </svg>,
            color: "bg-[#FF00FF]", // Pink
        },
        {
            title: "Acts Fast",
            description: "It responds 'Dry soil?','Bad Air?','Rising Heat?'.It doesn't  wait. It reacts.",
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                       stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                       className="icon icon-tabler icons-tabler-outline icon-tabler-activity">
                <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                <path d="M3 12h4l3 8l4 -16l3 8h4"/>
            </svg>,
            color: "bg-[#2EB1A5]", // Teal
        },
        {
            title: "Now It Speaks",
            description: "It feels through expression nd moods, your plant finally stops being silent.",
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                       stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                       className="icon icon-tabler icons-tabler-outline icon-tabler-speakerphone">
                <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                <path d="M18 8a3 3 0 0 1 0 6"/>
                <path d="M10 8v11a1 1 0 0 1 -1 1h-1a1 1 0 0 1 -1 -1v-5"/>
                <path
                    d="M12 8l4.524 -3.77a.9 .9 0 0 1 1.476 .692v12.156a.9 .9 0 0 1 -1.476 .692l-4.524 -3.77h-8a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h8"/>
            </svg>,
            color: "bg-[#FFD300]", // Yellow
        },
        {
            title: "Never Forgets",
            description: "It remembers what you forget 'Water Schedules','Environment shifts'. The little things you didn't notice.",
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                       stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                       className="icon icon-tabler icons-tabler-outline icon-tabler-wheat">
                <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                <path d="M12.014 21.514v-3.75"/>
                <path
                    d="M5.93 9.504l-.43 1.604c-.712 2.659 .866 5.391 3.524 6.105c.997 .268 1.993 .535 2.99 .801v-3.44c-.164 -2.105 -1.637 -3.879 -3.676 -4.426l-2.408 -.644"/>
                <path
                    d="M13.744 11.164c.454 -.454 .815 -.994 1.061 -1.587c.246 -.594 .372 -1.23 .372 -1.873c0 -.643 -.126 -1.279 -.372 -1.872c-.246 -.594 -.606 -1.133 -1.061 -1.588l-1.73 -1.73l-1.73 1.73c-.454 .454 -.815 .994 -1.06 1.588c-.246 .594 -.372 1.23 -.373 1.872c0 .643 .127 1.279 .373 1.873c.246 .594 .606 1.133 1.06 1.587"/>
                <path
                    d="M18.099 9.504l.43 1.604c.712 2.659 -.866 5.391 -3.525 6.105c-.997 .268 -1.994 .535 -2.99 .801v-3.44c.164 -2.105 1.637 -3.879 3.677 -4.426l2.408 -.644"/>
            </svg>,
            color: "bg-[#D8F3F0]",
        },
        {
            title: "Alerts Before Regrets",
            description: "It notifies you first before things go wrong , you already know. Smart alerts, right when they matter.",
            icon: <IconRouteAltLeft size={32}/>,
            color: "bg-[#9BB0FF]", // Soft Blue
        },
        {
            title: "24/7 Customer Support",
            description: "We are available a 100% of the time.",
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                       stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                       className="icon icon-tabler icons-tabler-outline icon-tabler-clock-check">
                <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                <path d="M20.942 13.021a9 9 0 1 0 -9.407 7.967"/>
                <path d="M12 7v5l3 3"/>
                <path d="M15 19l2 2l4 -4"/>
            </svg>,
            color: "bg-[#FF7966]", // Coral
        },
        {
            title: "Tap.Done.",
            description: "It reacts to a tap one touch on your screen and your plant gets water. Simple, instant,done.",
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                       stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                       className="icon icon-tabler icons-tabler-outline icon-tabler-sun-electricity">
                <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                <path d="M8 12a4 4 0 0 0 4 4m0 -8a4 4 0 0 0 -4 4"/>
                <path d="M3 12h1"/>
                <path d="M12 3v1"/>
                <path d="M12 20v1"/>
                <path d="M5.6 5.6l.7 .7"/>
                <path d="M6.3 17.7l-.7 .7"/>
                <path d="M20 7l-3 5h4l-3 5"/>
            </svg>,
            color: "bg-[#E1F324]", // Lime
        },
        {
            title: "Never Out of Touch",
            description: "It never really leaves you .Even when you're away,your plant and its little world stays within reach.",
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                       stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                       className="icon icon-tabler icons-tabler-outline icon-tabler-user-heart">
                <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                <path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0"/>
                <path d="M6 21v-2a4 4 0 0 1 4 -4h.5"/>
                <path
                    d="M18 22l3.35 -3.284a2.143 2.143 0 0 0 .005 -3.071a2.242 2.242 0 0 0 -3.129 -.006l-.224 .22l-.223 -.22a2.242 2.242 0 0 0 -3.128 -.006a2.143 2.143 0 0 0 -.006 3.071l3.355 3.296"/>
            </svg>,
            color: "bg-[#6C5CE7]",
        },
    ];

    return (
        <section className="py-20 px-4 bg-white">
            <div className="max-w-7xl mx-auto mb-16">
                <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85] text-black">
                    Features <br/>
                    <span className="italic text-[#FF4545]">Built Different.</span>
                </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border-2 border-black">
                {features.map((feature, index) => (
                    <Feature key={feature.title} {...feature} index={index} />
                ))}
            </div>
        </section>
    );
}

const Feature = ({ title, description, icon, color, index }) => {
    return (
        <div className={cn(
            "group relative p-8 md:p-10 border-2 border-black transition-colors duration-200",
            color,
            "hover:bg-black hover:text-white"
        )}>
            {/* The "Pressed" Shadow Effect on Hover */}
            <div className="absolute inset-0 bg-black translate-x-0 translate-y-0 opacity-0 group-hover:opacity-10 group-hover:translate-x-2 group-hover:translate-y-2 -z-10 transition-all" />

            <div className="mb-8 flex items-center justify-between">
                <div className="p-3 border-4 border-black bg-white text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:shadow-none group-hover:translate-x-1 group-hover:translate-y-1 transition-all">
                    {icon}
                </div>
                <span className="text-4xl font-black opacity-10 group-hover:opacity-30 transition-opacity">
                    0{index + 1}
                </span>
            </div>

            <div className="relative z-10">
                <h3 className="text-2xl font-black uppercase tracking-tighter mb-4 leading-tight">
                    {title}
                </h3>
                <p className="text-sm md:text-base font-bold leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                    {description}
                </p>
            </div>

            {/* Bottom Accent Decor */}
            <div className="mt-8 h-1 w-12 bg-black group-hover:bg-white transition-colors" />
        </div>
    );
};
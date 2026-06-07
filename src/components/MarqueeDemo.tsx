import { cn } from "../libs/utils";
import { Marquee } from "./ui-stuff/marquee";

const reviews = [
    {
        name: "Jack",
        username: "@jack",
        body: "I've never seen anything like this before. It's amazing. I love it.",
        img: "https://avatar.vercel.sh/jack",
        color: "bg-[#FFD300]"
    },
    {
        name: "Jill",
        username: "@jill",
        body: "I don't know what to say. I'm speechless. This is amazing.",
        img: "https://avatar.vercel.sh/jill",
        color: "bg-[#2EB1A5]"
    },
    {
        name: "John",
        username: "@john",
        body: "I'm at a loss for words. This is amazing. I love it.",
        img: "https://avatar.vercel.sh/john",
        color: "bg-[#FFD300]"
    },
    {
        name: "Jane",
        username: "@jane",
        body: "I'm at a loss for words. This is amazing. I love it.",
        img: "https://avatar.vercel.sh/jane",
        color: "bg-[#FF4545]"
    },
    {
        name: "Jenny",
        username: "@jenny",
        body: "I'm at a loss for words. This is amazing. I love it.",
        img: "https://avatar.vercel.sh/jenny",
        color: "bg-white"
    },
    {
        name: "James",
        username: "@james",
        body: "I'm at a loss for words. This is amazing. I love it.",
        img: "https://avatar.vercel.sh/james",
        color: "bg-[#FF00FF]"
    },
];

const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);

const ReviewCard = ({
                        img,
                        name,
                        username,
                        body,
                        color,
                    }: {
    img: string;
    name: string;
    username: string;
    body: string;
    color: string;
}) => {
    return (
        <figure
            className={cn(
                "relative w-72 cursor-pointer overflow-hidden p-6 mb-4",
                "border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]",
                "hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
            )}
        >
            <div className="flex flex-row items-center gap-3">
                <div className={cn("p-1 border-2 border-black rounded-full", color)}>
                    <img className="rounded-full" width="40" height="40" alt="" src={img} />
                </div>
                <div className="flex flex-col">
                    <figcaption className="text-base font-black uppercase tracking-tighter leading-none">
                        {name}
                    </figcaption>
                    <p className="text-xs font-bold opacity-60">{username}</p>
                </div>
            </div>
            <blockquote className="mt-4 text-sm font-bold leading-tight">"{body}"</blockquote>

            {/* Decorative corner element */}
            <div className="absolute top-0 right-0 w-8 h-8 bg-black/5 border-l-2 border-b-2 border-black" />
        </figure>
    );
};

export function MarqueeDemo() {
    return (
        <section className="bg-white border-t-4 border-black py-16 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 mb-12">
                <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.8] mb-4">
                    The <span className="text-[#FF4545] italic">word</span> <br /> on the street.
                </h2>
                <div className="w-32 h-4 bg-[#E1F324] border-2 border-black" />
            </div>

            <div className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] bg-repeat">

                <div className="absolute inset-0 bg-[#FFD300]/5 pointer-events-none" />

                <Marquee pauseOnHover className="[--duration:30s] py-4">
                    {firstRow.map((review) => (
                        <ReviewCard key={review.username} {...review} />
                    ))}
                </Marquee>

                <Marquee reverse pauseOnHover className="[--duration:35s] py-4">
                    {secondRow.map((review) => (
                        <ReviewCard key={review.username} {...review} />
                    ))}
                </Marquee>

                {/* Hard edged masking instead of soft gradients */}
                <div className="pointer-events-none absolute inset-y-0 left-0 w-20 border-r-4 border-black bg-white/50 backdrop-blur-sm hidden md:block"></div>
                <div className="pointer-events-none absolute inset-y-0 right-0 w-20 border-l-4 border-black bg-white/50 backdrop-blur-sm hidden md:block"></div>
            </div>

            <div className="mt-12 flex justify-center">
                <div className="bg-black text-white px-6 py-2 font-black uppercase tracking-widest text-xs rotate-[-1deg]">
                    10,000+ Happy Pookies
                </div>
            </div>
        </section>
    );
}
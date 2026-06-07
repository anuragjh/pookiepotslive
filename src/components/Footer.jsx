import React from "react";
import { useNavigate } from "react-router-dom";
import { Globe, Cpu } from "lucide-react";
import { FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
    const navigate = useNavigate();

    const handleNavigation = (link) => {
        const routes = {
            About: "/aboutus",
            Support: "/support",
            GetApp: "/shop",
            FAQ: "/faqs",
            Shop: "/shop",
            Play: "/",
            Resources: "/support"
        };

        navigate(routes[link] || "/");
    };

    return (
      <footer className="w-full bg-[#FF4545] px-6 py-10 sm:px-12 lg:py-16 font-sans selection:bg-white selection:text-[#FF4545] border-t-4 border-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start border-b-4 border-black pb-12">
            <div className="md:col-span-4">
              <h2
                onClick={() => navigate("/")}
                className="text-4xl sm:text-6xl font-black uppercase tracking-tighter leading-[0.8] text-black italic cursor-pointer"
              >
                Pots for <br /> pookies
              </h2>
            </div>

            <div className="md:col-span-5 grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                {["About", "Support", "Get App", "FAQ"].map((link) => (
                  <button
                    key={link}
                    onClick={() => handleNavigation(link)}
                    className="text-left text-lg font-black hover:bg-black hover:text-white transition-colors uppercase tracking-tighter px-2 w-fit border-2 border-transparent hover:border-black"
                  >
                    {link}
                  </button>
                ))}
              </div>

              <div className="flex flex-col gap-3">
                {["Privacy policies", "Terms & conditions", "Shop"].map(
                  (link) => (
                    <div
                      key={link}
                      onClick={() => handleNavigation(link)}
                      className="flex items-center gap-2 group cursor-pointer"
                    >
                      <span className="text-lg font-black uppercase tracking-tighter opacity-40">
                        {link}
                      </span>

                      <span className="text-[9px] font-black bg-black text-white px-2 py-0.5 uppercase tracking-widest whitespace-nowrap">
                        imps!
                      </span>
                    </div>
                  ),
                )}
              </div>
            </div>

            <div className="md:col-span-3 flex flex-col items-start md:items-end gap-6">
              <div className="relative group">
                <div className="absolute inset-0 bg-black translate-x-1.5 translate-y-1.5 transition-transform group-hover:translate-x-0 group-hover:translate-y-0" />

                <button
                  onClick={() => navigate("/support")}
                  className="relative bg-[#E1F324] text-black border-2 border-black px-8 py-3 font-black uppercase tracking-tighter text-xl flex items-center gap-3 active:scale-95 transition-transform"
                >
                  Get In Touch ↗
                </button>
              </div>

              <div className="flex flex-col items-start md:items-end gap-2">
                <p className="text-[10px] font-black uppercase tracking-widest text-black">
                  Featured in
                </p>

                <div className="flex gap-2">
                  {[<Cpu size={14} />, "F", "A", "✱"].map((icon, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 bg-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center text-black font-black text-[10px]"
                    >
                      {icon}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-12">
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-[#2EB1A5] border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center font-black italic text-xl">
                  OK
                </div>

                <div>
                  <h3 className="text-xl font-black uppercase tracking-tighter leading-none">
                    Built for
                  </h3>

                  <p className="text-lg font-bold italic text-black/80">
                    pet lovers • plant lovers
                  </p>
                </div>
              </div>

              <div className="space-y-2 max-w-sm">
                <p className="text-[10px] font-bold uppercase leading-tight opacity-70">
                  JetBrains Mono used under personal license.
                  <br />
                  <span className="underline decoration-2 cursor-pointer">
                    © All rights reserved. By Team Fennec 2026
                  </span>
                </p>

                <p className="font-black text-sm uppercase tracking-tighter">
                  Pet plants for world by India. <br />☾{" "}
                  <span className="italic">Beauty with brains!</span>
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-8 lg:items-end">
              <div className="bg-white border-4 border-black p-6 w-full max-w-md shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <p className="text-xs font-black mb-4 uppercase tracking-widest">
                  Subscribe for the brew!
                </p>

                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="flex-1 bg-white border-2 border-black px-4 py-2 placeholder:text-black/30 text-xs font-black focus:outline-none transition-all"
                  />

                  <button className="bg-black text-white px-6 py-2 border-2 border-black font-black uppercase tracking-tighter text-xs active:translate-x-1 active:translate-y-1 transition-all shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
                    Join
                  </button>
                </div>
              </div>

              <div className="flex gap-6 items-center">
                {[FaInstagram, FaLinkedin, FaTwitter, Globe].map((Icon, i) => (
                  <Icon
                    key={i}
                    className="cursor-pointer hover:bg-black hover:text-white p-1 rounded-none border-2 border-transparent hover:border-black transition-all text-3xl"
                  />
                ))}
                <span className="font-black text-xl cursor-pointer hover:underline tracking-tighter">
                  Bē
                </span>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t-2 border-black/20 flex flex-wrap gap-x-8 gap-y-2 text-[9px] font-black uppercase tracking-[0.2em] text-black">
            <p>Copyright & stuff...</p>
            <p>From Bengal with 🤍</p>

            <p
              onClick={() => navigate("/faqs")}
              className="hover:bg-black hover:text-white px-1 cursor-pointer"
            >
              Terms & Conditions
            </p>

            <p
              onClick={() => navigate("/support")}
              className="hover:bg-black hover:text-white px-1 cursor-pointer"
            >
              Privacy Policy
            </p>
          </div>
        </div>
      </footer>
    );
};

export default Footer;
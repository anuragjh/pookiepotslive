"use client";

import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Shop", href: "/shop" },
        { name: "Faqs", href: "/faqs" },
        { name: "About Us", href: "/aboutus" },
        { name: "Support", href: "/support" }
    ];

    return (
        <nav className="sticky top-0 z-[100] bg-black text-white border-b-4 border-black select-none shadow-[0_4px_0_0_rgba(0,0,0,1)]">
            <div className="w-full mx-auto px-4 sm:px-6">
                <div className="flex justify-between items-stretch h-[70px]">

                    <div className="flex items-center">
                        <NavLink
                            to="/"
                            className="text-3xl font-black tracking-tighter uppercase cursor-pointer hover:text-[#fff500] transition-colors"
                        >
                            Pookiepots
                        </NavLink>
                    </div>

                    <div className="hidden lg:flex items-stretch">
                        <div className="flex items-center gap-3 px-4">
                            {navLinks.map((link) => (
                                <NavLink
                                    key={link.name}
                                    to={link.href}
                                    end={link.href === "/"}
                                    className={({ isActive }) =>
                                        `
                                        px-4 py-2 text-xs font-black uppercase tracking-widest transition-all border-2
                                        ${
                                            isActive
                                                ? "bg-[#E1F324] text-black border-black shadow-[3px_3px_0px_0px_rgba(255,255,255,1)]"
                                                : "border-transparent hover:border-white hover:text-[#E1F324]"
                                        }
                                        `
                                    }
                                >
                                    {link.name}
                                </NavLink>
                            ))}
                        </div>

                        <div className="flex items-stretch border-l-4 border-white/10">
                            <NavLink
                                to={"/createaccount"}
                                end={navLinks.href === "/"}
                                className="px-8 h-full flex items-center font-black uppercase text-xs tracking-widest hover:bg-white hover:text-black transition-all"
                            >
                                Create Account
                            </NavLink>

                            <div className="flex items-center px-4">
                                <NavLink
                                    to={"/#"}
                                    end={navLinks.href === "/"}
                                    className="px-6 py-3 bg-[#ff90e8] text-black border-2 border-black font-black text-sm uppercase tracking-tighter shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all"
                                >
                                    Get App
                                </NavLink>
                            </div>
                        </div>
                    </div>

                    <div className="lg:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 border-2 border-white bg-black shadow-[3px_3px_0px_0px_rgba(255,144,232,1)]"
                        >
                            <div className="space-y-1.5">
                                <div
                                    className={`w-6 h-1 bg-white transition-all ${
                                        isOpen ? "rotate-45 translate-y-2.5" : ""
                                    }`}
                                ></div>
                                <div
                                    className={`w-6 h-1 bg-white transition-all ${
                                        isOpen ? "opacity-0" : ""
                                    }`}
                                ></div>
                                <div
                                    className={`w-6 h-1 bg-white transition-all ${
                                        isOpen ? "-rotate-45 -translate-y-2.5" : ""
                                    }`}
                                ></div>
                            </div>
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="absolute top-[74px] left-0 w-full bg-black z-[100] border-b-4 border-black flex flex-col font-black text-white">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.href}
                            end={link.href === "/"}
                            onClick={() => setIsOpen(false)}
                            className={({ isActive }) =>
                                `
                                w-full px-8 py-6 uppercase tracking-widest border-t border-white/10 transition-colors
                                ${
                                    isActive
                                        ? "bg-[#E1F324] text-black"
                                        : "hover:bg-[#E1F324] hover:text-black"
                                }
                                `
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}

                    <NavLink
                        to={"/createaccount"}
                        end={navLinks.href === "/"}
                        onClick={() => setIsOpen(false)}
                        className="w-full px-8 py-6 bg-white text-black uppercase tracking-widest border-t-4 border-black"
                    >
                        Create Account
                    </NavLink>

                    <NavLink
                        to={"/"}
                        end={navLinks.href === "/"}
                        onClick={() => setIsOpen(false)}
                        className="w-full px-8 py-8 bg-[#ff90e8] text-black font-black text-2xl uppercase tracking-tighter border-t-4 border-black text-center"
                    >
                        Get App ↗
                    </NavLink>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
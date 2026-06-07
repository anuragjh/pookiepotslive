"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
    motion,
    AnimatePresence,
    useSpring,
    useMotionValue
} from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";
import { getProducts } from "../backend/product.js";

const Shop = () => {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [hoveredProduct, setHoveredProduct] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [maxPrice, setMaxPrice] = useState(500);
    const [showFilters, setShowFilters] = useState(false);
    const [loading, setLoading] = useState(true);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = {
        damping: 25,
        stiffness: 150
    };

    const edgeX = useSpring(mouseX, springConfig);
    const edgeY = useSpring(mouseY, springConfig);

    useEffect(() => {
        async function fetchProducts() {
            try {
                const data = await getProducts();
                setProducts(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }

        fetchProducts();
    }, []);

    const filteredProducts = useMemo(() => {
        return products.filter(
            (p) =>
                p.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
                p.price <= maxPrice
        );
    }, [products, searchQuery, maxPrice]);

    const handleMouseMove = (e) => {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
    };
    const handleProductClick = (product) => {
        if (product.totalAvailable === 0) {
            return;
        }

        navigate(`/product/${product.name}`, {
            state: {
                product
            }
        });
    };

    if (loading) {
        return (
            <section className="min-h-screen bg-[#111] text-white flex items-center justify-center">
                <h1 className="text-3xl font-black uppercase">
                    Loading Products...
                </h1>
            </section>
        );
    }

    return (
        <section
            className="w-full bg-[#111] text-white py-12 md:py-20 px-4 md:px-6 min-h-screen font-sans selection:bg-[#FF4545] cursor-default overflow-x-hidden"
            onMouseMove={handleMouseMove}
        >
            <div className="max-w-6xl mx-auto">
                <div className="mb-12 md:mb-16 text-center">
                    <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-4">
                        Shop <span className="text-[#FF90E8] italic">Pookies.</span>
                    </h2>
                </div>

                <div className="mb-12 flex flex-col gap-4">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="relative flex-1 group">
                            <div className="absolute inset-0 bg-[#FF4545] translate-x-1 translate-y-1"></div>

                            <div className="relative flex items-center bg-white border-2 border-black p-3">
                                <Search className="text-black mr-2" size={20} />

                                <input
                                    type="text"
                                    placeholder="SEARCH BEAUTIES..."
                                    className="w-full bg-transparent text-black font-black uppercase outline-none"
                                    value={searchQuery}
                                    onChange={(e) =>
                                        setSearchQuery(e.target.value)
                                    }
                                />
                            </div>
                        </div>

                        <button
                            onClick={() =>
                                setShowFilters(!showFilters)
                            }
                            className="relative group h-[52px]"
                        >
                            <div className="absolute inset-0 bg-[#E1F324] translate-x-1 translate-y-1"></div>

                            <div className="relative h-full flex items-center justify-center bg-white border-2 border-black px-6 text-black font-black uppercase gap-2">
                                <SlidersHorizontal size={18} />
                                {showFilters ? "HIDE" : "FILTER"}
                            </div>
                        </button>
                    </div>

                    <AnimatePresence>
                        {showFilters && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{
                                    height: "auto",
                                    opacity: 1
                                }}
                                exit={{
                                    height: 0,
                                    opacity: 0
                                }}
                                className="overflow-hidden"
                            >
                                <div className="bg-[#1a1a1a] border-2 border-white/20 p-6">
                                    <div className="flex justify-between mb-2">
                                        <span>Max Price</span>
                                        <span>₹{maxPrice}</span>
                                    </div>

                                    <input
                                        type="range"
                                        min="0"
                                        max="1000"
                                        step="50"
                                        value={maxPrice}
                                        onChange={(e) =>
                                            setMaxPrice(
                                                parseInt(
                                                    e.target.value
                                                )
                                            )
                                        }
                                        className="w-full"
                                    />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {filteredProducts.length === 0 ? (
                    <div className="text-center py-20">
                        <h2 className="text-3xl font-black uppercase">
                            No Products Found
                        </h2>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:hidden">
                            {filteredProducts.map((product, index) => (
                                <div
                                    key={index}
                                    onClick={() => handleProductClick(product)}
                                    className={product.totalAvailable === 0 ? "cursor-not-allowed opacity-70" : "cursor-pointer"}
                                >
                                    <div className="relative aspect-[4/5] border-4 border-black bg-white p-2 overflow-hidden">
                                        <img
                                            src={product.images?.[0]}
                                            alt={product.name}
                                            className="w-full h-full object-cover"
                                        />

                                        <div className="absolute top-2 right-2 bg-black text-white px-2 py-1 font-black text-sm">
                                            ₹{product.price}
                                        </div>

                                        {product.totalAvailable === 0 && (
                                            <div className="absolute bottom-2 left-2 bg-red-600 text-white px-2 py-1 font-black text-xs uppercase">
                                                Out Of Stock
                                            </div>
                                        )}
                                    </div>

                                    <div className="mt-4">
                                        <h3 className="text-2xl font-black uppercase">
                                            {product.name}
                                        </h3>

                                        <p className="text-sm text-gray-400 mt-2">
                                            {product.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="hidden lg:flex flex-col border-t-2 border-white/20">
                            {filteredProducts.map((product, index) => (
                                <div
                                    key={index}
                                    onMouseEnter={() =>
                                        setHoveredProduct(product)
                                    }
                                    onMouseLeave={() =>
                                        setHoveredProduct(null)
                                    }

                                    onClick={() => handleProductClick(product)}
                                    className={`group relative border-b-2 border-white/20 py-12 flex items-center justify-between px-4 ${
                                        product.totalAvailable === 0
                                            ? "cursor-not-allowed opacity-60"
                                            : "cursor-pointer hover:bg-white/5"
                                    }`}

                                >
                                    <div className="flex flex-col gap-2">
                                        <h3 className="text-6xl font-black uppercase tracking-tighter leading-none">
                                            {product.name}
                                        </h3>

                                        <p className="text-sm text-white/50 max-w-xl">
                                            {product.description}
                                        </p>

                                        {product.totalAvailable === 0 && (
                                            <span className="text-red-500 font-black uppercase text-xs">
                                                Out Of Stock
                                            </span>
                                        )}
                                    </div>

                                    <div>
                                        <span className="text-3xl font-black italic">
                                            ₹{product.price}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}

                <AnimatePresence>
                    {hoveredProduct && (
                        <motion.div
                            style={{
                                left: edgeX,
                                top: edgeY,
                                x: "-50%",
                                y: "-50%"
                            }}
                            initial={{
                                opacity: 0,
                                scale: 0.5
                            }}
                            animate={{
                                opacity: 1,
                                scale: 1
                            }}
                            exit={{
                                opacity: 0,
                                scale: 0.5
                            }}
                            className="fixed pointer-events-none z-[100] w-[250px] h-[320px] hidden lg:block"
                        >
                            <div className="relative w-full h-full border-4 border-black bg-white p-2">
                                <img
                                    src={hoveredProduct.images?.[0]}
                                    alt={hoveredProduct.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className="mt-20 opacity-10 pointer-events-none select-none overflow-hidden whitespace-nowrap hidden md:block">
                <p className="text-[15vw] font-black uppercase leading-none">
                    Fresh Drops • Rare Finds • Fresh Drops •
                </p>
            </div>
        </section>
    );
};

export default Shop;
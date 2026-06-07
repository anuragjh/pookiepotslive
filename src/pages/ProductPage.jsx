"use client";

import React, { useState } from "react";
import { useLocation, Navigate, useNavigate } from "react-router-dom";
import {
    Star,
    ShoppingCart,
    Info,
    Droplets,
    Sun,
    Thermometer,
    MessageSquare,
    X,
    RefreshCcw,
    ArrowRight
} from "lucide-react";

import {
    checkEmail,
    createOrder,
    verifyPayment
} from "../backend/paymentService.js";

const ProductPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const product = location.state?.product;

    const [selectedImage, setSelectedImage] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [formData, setFormData] = useState({
        fullName: "",
        email: ""
    });

    const [loading, setLoading] = useState(false);
    const [refreshingEmail, setRefreshingEmail] = useState(false);
    const [error, setError] = useState("");

    if (!product) {
        return <Navigate to="/shop" />;
    }

    const care = [
        {
            icon: <Droplets size={20} />,
            label: "Water",
            text: "Water when soil feels dry."
        },
        {
            icon: <Sun size={20} />,
            label: "Light",
            text: "Bright indirect sunlight."
        },
        {
            icon: <Thermometer size={20} />,
            label: "Temp",
            text: "18°C–30°C"
        }
    ];

    const loadRazorpayScript = () => {
        return new Promise((resolve) => {
            const script = document.createElement("script");
            script.src = "https://checkout.razorpay.com/v1/checkout.js";

            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);

            document.body.appendChild(script);
        });
    };

    const handleEmailRefresh = async () => {
        if (!formData.email) return;

        setRefreshingEmail(true);
        setError("");

        setTimeout(async () => {
            try {
                const allowed = await checkEmail(formData.email);

                if (!allowed) {
                    setError("Email still not allowed");
                } else {
                    setError("");
                }
            } catch (err) {
                setError("Failed to refresh email status");
            } finally {
                setRefreshingEmail(false);
            }
        }, 3000);
    };

    const handlePaymentFlow = async () => {
        if (!formData.fullName || !formData.email) {
            setError("Please fill all fields");
            return;
        }

        try {
            setLoading(true);
            setError("");

            const allowed = await checkEmail(formData.email);

            if (!allowed) {
                setError("This email is not allowed for purchase");
                setLoading(false);
                return;
            }

            const orderData = await createOrder({
                userName: formData.fullName,
                userEmail: formData.email,
                plantType: product.plantType,
                amount: product.price
            });

            const scriptLoaded = await loadRazorpayScript();

            if (!scriptLoaded) {
                setError("Razorpay SDK failed to load");
                setLoading(false);
                return;
            }

            const options = {
                key: orderData.key,
                amount: orderData.amount,
                currency: orderData.currency,
                order_id: orderData.orderId,
                name: "Pookie Pots",
                description: product.name,
                image: product.images?.[0],

                handler: async function (response) {
                    try {
                        const verifyRes = await verifyPayment({
                            orderId: response.razorpay_order_id,
                            paymentId: response.razorpay_payment_id,
                            signature: response.razorpay_signature,

                            userName: formData.fullName,
                            userEmail: formData.email,
                            plantType: product.plantType,
                            amount: product.price
                        });

                        console.log("Verification Success:", verifyRes);

                        setIsModalOpen(false);
                        navigate("/thanks");

                    } catch (err) {
                        console.log(
                            "VERIFY ERROR:",
                            err.response?.data || err.message
                        );

                        setError(
                            err.response?.data?.message ||
                            "Payment verification failed"
                        );
                    }
                },

                prefill: {
                    name: formData.fullName,
                    email: formData.email
                },

                theme: {
                    color: "#000000"
                }
            };

            const razor = new window.Razorpay(options);
            razor.open();

        } catch (err) {
            setError("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="w-full bg-white min-h-screen font-sans relative">

            <div className="bg-[#E1F324] border-b-4 border-black py-3 px-6">
                <p className="text-xs font-black uppercase tracking-widest">
                    Shop / Plants / {product.name}
                </p>
            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2">

                <div className="p-6 md:p-12 bg-[#fafafa]">
                    <div className="sticky top-24 space-y-6">

                        <div className="relative border-4 border-black bg-white p-2">
                            <img
                                src={product.images[selectedImage]}
                                alt={product.name}
                                className="w-full aspect-square object-cover"
                            />
                        </div>

                        <div className="flex gap-4">
                            {product.images.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setSelectedImage(idx)}
                                    className={`w-24 h-24 border-4 border-black transition-transform ${
                                        selectedImage === idx
                                            ? "scale-105"
                                            : "opacity-50"
                                    }`}
                                >
                                    <img
                                        src={img}
                                        alt=""
                                        className="w-full h-full object-cover"
                                    />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>


                <div className="p-6 md:p-12 space-y-10">

                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <div className="flex text-black">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={16}
                                        fill={
                                            i < Math.floor(product.rating)
                                                ? "black"
                                                : "none"
                                        }
                                    />
                                ))}
                            </div>

                            <span className="text-xs font-black uppercase">
                                {product.rating} Rating
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-black uppercase">
                            {product.name}
                        </h1>

                        <p className="text-3xl font-black italic text-[#FF4545]">
                            ₹{product.price}
                        </p>
                    </div>


                    <div className="bg-[#E1F324] border-4 border-black p-6">
                        <p className="font-bold text-lg">
                            {product.description}
                        </p>
                    </div>


                    <div className="flex flex-col sm:flex-row gap-4">
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="flex-1 bg-black text-white border-4 border-black py-5 px-8 font-black uppercase text-xl flex items-center justify-center gap-3 hover:translate-x-1 hover:translate-y-1 shadow-[4px_4px_0px_0px_rgba(225,243,36,1)] transition-all active:shadow-none"
                        >
                            <ShoppingCart size={24} />
                            Buy Now
                        </button>

                        <button className="bg-white text-black border-4 border-black p-5 font-black uppercase flex items-center justify-center hover:bg-[#fafafa]">
                            <MessageSquare size={24} className="mr-2" />
                            Review
                        </button>
                    </div>


                    <div className="space-y-4">
                        <h3 className="text-2xl font-black uppercase">
                            Care Guide
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {care.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="border-2 border-black p-4"
                                >
                                    <div className="flex items-center gap-2 mb-1">
                                        {item.icon}
                                        <span className="font-black uppercase text-xs">
                                            {item.label}
                                        </span>
                                    </div>

                                    <p className="text-xs font-bold">
                                        {item.text}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>


                    <div className="border-4 border-black">
                        <div className="bg-black text-white px-4 py-2 flex items-center gap-2">
                            <Info size={18} />
                            <span className="font-black uppercase text-xs">
                                Stock Details
                            </span>
                        </div>

                        <div className="p-6 bg-white">
                            <p className="font-bold uppercase mt-2">
                                Plant Type: {product.plantType}
                            </p>
                        </div>
                    </div>
                </div>
            </div>


            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="relative bg-white border-4 border-black w-full max-w-md shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">

                        <div className="bg-[#E1F324] border-b-4 border-black p-4 flex justify-between items-center">
                            <h2 className="font-black uppercase text-xl tracking-tighter">
                                Enter Details
                            </h2>

                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="border-2 border-black p-1 hover:bg-black hover:text-white transition-colors"
                            >
                                <X size={20} strokeWidth={3} />
                            </button>
                        </div>


                        <div className="p-6 space-y-6">
                            <div className="space-y-2">
                                <label className="block font-black uppercase text-xs">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    value={formData.fullName}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            fullName: e.target.value
                                        })
                                    }
                                    placeholder="Jane Doe"
                                    className="w-full border-4 border-black p-3 font-bold focus:outline-none focus:bg-[#E1F324] transition-colors"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="block font-black uppercase text-xs">
                                    Email Address
                                </label>

                                <div className="relative">
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                email: e.target.value
                                            })
                                        }
                                        placeholder="jane@example.com"
                                        className="w-full border-4 border-black p-3 font-bold focus:outline-none focus:bg-[#E1F324] transition-colors"
                                    />

                                    <button
                                        onClick={handleEmailRefresh}
                                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 border-2 border-black bg-white hover:bg-black hover:text-white transition-all active:scale-90"
                                    >
                                        <RefreshCcw
                                            size={16}
                                            strokeWidth={3}
                                            className={
                                                refreshingEmail
                                                    ? "animate-spin"
                                                    : ""
                                            }
                                        />
                                    </button>
                                </div>
                            </div>

                            {error && (
                                <p className="text-red-500 font-bold text-sm">
                                    {error}
                                </p>
                            )}

                            <button
                                onClick={handlePaymentFlow}
                                disabled={loading}
                                className="w-full bg-black text-white border-4 border-black py-4 font-black uppercase flex items-center justify-center gap-2 hover:bg-[#FF4545] transition-colors"
                            >
                                {loading
                                    ? "Processing..."
                                    : "Next Step"}

                                <ArrowRight size={20} strokeWidth={3} />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default ProductPage;
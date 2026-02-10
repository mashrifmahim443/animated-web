"use client";

import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const { scrollY } = useScroll();

    useEffect(() => {
        const updateScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", updateScroll);
        return () => window.removeEventListener("scroll", updateScroll);
    }, []);

    return (
        <motion.nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 h-[60px] flex items-center transition-all duration-500",
                isScrolled
                    ? "bg-background/80 backdrop-blur-xl border-b border-white/5"
                    : "bg-transparent"
            )}
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
            <div className="container mx-auto px-6 h-full flex items-center justify-between">
                {/* Logo */}
                <Link
                    href="/"
                    className="text-xl font-bold tracking-tighter text-text-main hover:opacity-80 transition-opacity"
                >
                    WH-1000XM6
                </Link>

                {/* Center Links */}
                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-text-muted">
                    {["Overview", "Technology", "Noise Cancelling", "Specs"].map(
                        (item) => (
                            <Link
                                key={item}
                                href={`#${item.toLowerCase().replace(" ", "-")}`}
                                className="hover:text-text-main transition-colors"
                            >
                                {item}
                            </Link>
                        )
                    )}
                </div>

                {/* Right CTA */}
                <div className="flex items-center">
                    <Link
                        href="#buy"
                        className="group relative px-5 py-2 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-xs font-semibold tracking-wide overflow-hidden transition-all hover:shadow-[0_0_20px_rgba(0,80,255,0.4)]"
                    >
                        <span className="relative z-10 flex items-center gap-1">
                            Pre-order
                            <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                    </Link>
                </div>
            </div>
        </motion.nav>
    );
};

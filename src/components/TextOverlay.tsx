"use client";

import React from "react";
import { MotionValue, motion, useTransform, useMotionValueEvent } from "framer-motion";
import { cn } from "@/lib/utils";

interface TextOverlayProps {
    progress: MotionValue<number>;
}

const Section = ({
    children,
    className,
    opacity,
    y,
}: {
    children: React.ReactNode;
    className?: string;
    opacity: MotionValue<number>;
    y: MotionValue<number>;
}) => (
    <motion.div
        style={{ opacity, y }}
        className={cn(
            "fixed top-0 left-0 w-full h-full flex flex-col justify-center px-8 md:px-24 pointer-events-none",
            className
        )}
    >
        {children}
    </motion.div>
);

export const TextOverlay = ({ progress }: TextOverlayProps) => {
    // Hero: 0-15%
    const heroOpacity = useTransform(progress, [0, 0.1, 0.15], [1, 1, 0]);
    const heroY = useTransform(progress, [0, 0.15], [0, -50]);

    // Engineering: 15-40%
    const engOpacity = useTransform(
        progress,
        [0.15, 0.2, 0.35, 0.4],
        [0, 1, 1, 0]
    );
    const engY = useTransform(progress, [0.15, 0.4], [50, -50]);

    // Noise Cancelling: 40-65%
    const ncOpacity = useTransform(
        progress,
        [0.4, 0.45, 0.6, 0.65],
        [0, 1, 1, 0]
    );
    const ncY = useTransform(progress, [0.4, 0.65], [50, -50]);

    // Sound: 65-85%
    const soundOpacity = useTransform(
        progress,
        [0.65, 0.7, 0.8, 0.85],
        [0, 1, 1, 0]
    );
    const soundY = useTransform(progress, [0.65, 0.85], [50, -50]);

    // Final / CTA: 85-100%
    const finalOpacity = useTransform(progress, [0.85, 0.9, 1], [0, 1, 1]);
    const finalY = useTransform(progress, [0.85, 1], [50, 0]);

    // Animation variants for children
    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    // Function to determine if section is active (for staggering)
    const [currentSection, setCurrentSection] = React.useState(0);

    useMotionValueEvent(progress, "change", (latest) => {
        if (latest < 0.15) setCurrentSection(0);
        else if (latest < 0.4) setCurrentSection(1);
        else if (latest < 0.65) setCurrentSection(2);
        else if (latest < 0.85) setCurrentSection(3);
        else setCurrentSection(4);
    });

    return (
        <div className="relative w-full h-full z-10 pointer-events-none">
            {/* Hero */}
            <Section opacity={heroOpacity} y={heroY} className="items-center text-center">
                <motion.div initial="hidden" animate={currentSection === 0 ? "visible" : "hidden"} variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
                    <motion.h1 variants={itemVariants} className="text-6xl md:text-8xl font-bold tracking-tighter mb-4 bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent">
                        Sony WH-1000XM6
                    </motion.h1>
                    <motion.p variants={itemVariants} className="text-xl md:text-2xl text-text-muted font-medium mb-2">
                        Silence, perfected.
                    </motion.p>
                    <motion.p variants={itemVariants} className="text-sm md:text-base text-text-muted/60 max-w-md mx-auto">
                        Flagship wireless noise cancelling, re-engineered for a world that never stops.
                    </motion.p>
                </motion.div>
            </Section>

            {/* Engineering - Left */}
            <Section opacity={engOpacity} y={engY} className="items-start text-left">
                <motion.div initial="hidden" animate={currentSection === 1 ? "visible" : "hidden"} variants={{ visible: { transition: { staggerChildren: 0.1 } } }} className="max-w-xl">
                    <motion.h2 variants={itemVariants} className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
                        Precision-engineered for silence.
                    </motion.h2>
                    <motion.p variants={itemVariants} className="text-lg text-text-muted mb-4">
                        Custom drivers, sealed acoustic chambers, and optimized airflow deliver studio-grade clarity.
                    </motion.p>
                    <motion.p variants={itemVariants} className="text-base text-text-muted/60">
                        Every component is tuned for balance, power, and comfort—hour after hour.
                    </motion.p>
                </motion.div>
            </Section>

            {/* Noise Cancelling - Right */}
            <Section opacity={ncOpacity} y={ncY} className="items-end text-right">
                <motion.div initial="hidden" animate={currentSection === 2 ? "visible" : "hidden"} variants={{ visible: { transition: { staggerChildren: 0.1 } } }} className="max-w-xl">
                    <motion.h2 variants={itemVariants} className="text-4xl md:text-6xl font-bold tracking-tight mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        Adaptive noise cancelling, redefined.
                    </motion.h2>
                    <ul className="space-y-4 text-lg text-text-muted">
                        {[
                            { text: "Multi-microphone array listens in every direction", color: "bg-primary" },
                            { text: "Real-time noise analysis adjusts to your environment", color: "bg-secondary" },
                            { text: "Your music stays pure—planes, trains, and crowds fade away", color: "bg-white" }
                        ].map((item, i) => (
                            <motion.li key={i} variants={itemVariants} className="flex items-center justify-end gap-3">
                                {item.text}
                                <span className={`w-2 h-2 rounded-full ${item.color}`} />
                            </motion.li>
                        ))}
                    </ul>
                </motion.div>
            </Section>

            {/* Sound - Centered */}
            <Section opacity={soundOpacity} y={soundY} className="items-center text-center">
                <motion.div initial="hidden" animate={currentSection === 3 ? "visible" : "hidden"} variants={{ visible: { transition: { staggerChildren: 0.1 } } }} className="max-w-2xl bg-black/40 backdrop-blur-md p-10 rounded-3xl border border-white/5">
                    <motion.h2 variants={itemVariants} className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
                        Immersive, lifelike sound.
                    </motion.h2>
                    <motion.p variants={itemVariants} className="text-xl text-text-muted mb-6">
                        High-performance drivers unlock detail, depth, and texture in every track.
                    </motion.p>
                    <motion.p variants={itemVariants} className="text-sm text-secondary uppercase tracking-widest font-semibold">
                        AI-Enhanced Upscaling
                    </motion.p>
                </motion.div>
            </Section>

            {/* Final CTA */}
            <Section opacity={finalOpacity} y={finalY} className="items-center text-center">
                <motion.div initial="hidden" animate={currentSection === 4 ? "visible" : "hidden"} variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
                    <motion.h2 variants={itemVariants} className="text-5xl md:text-7xl font-bold tracking-tighter mb-4">
                        Hear everything. <br /> Feel nothing else.
                    </motion.h2>
                    <motion.p variants={itemVariants} className="text-xl text-text-muted mb-8">
                        WH-1000XM6. Designed for focus, crafted for comfort.
                    </motion.p>
                    <motion.div variants={itemVariants} className="flex flex-col md:flex-row gap-6 pointer-events-auto justify-center">
                        <button className="px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:scale-105 transition-transform">
                            Experience WH-1000XM6
                        </button>
                        <button className="px-8 py-4 text-white hover:text-primary transition-colors font-medium text-lg">
                            See full specs
                        </button>
                    </motion.div>
                </motion.div>
            </Section>
        </div>
    );
};

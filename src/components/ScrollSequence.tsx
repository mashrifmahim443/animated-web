"use client";

import React, { useRef, useEffect, useState } from "react";
import { useMotionValueEvent, useTransform, MotionValue } from "framer-motion";

interface ScrollSequenceProps {
    progress: MotionValue<number>;
}

export const ScrollSequence = ({ progress }: ScrollSequenceProps) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loadedCount, setLoadedCount] = useState(0);
    const totalFrames = 40;

    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        let count = 0;

        for (let i = 0; i < totalFrames; i++) {
            const img = new Image();
            img.src = `/animated-web/sequence/frame-${(i + 1).toString().padStart(3, "0")}.jpg`;
            img.onload = () => {
                count++;
                setLoadedCount(prev => prev + 1);
            };
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, []);

    const currentIndex = useTransform(progress, [0, 1], [0, totalFrames - 1]);

    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Clear layout
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#050505";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const img = images[Math.round(index)];

        if (img && img.complete && img.naturalHeight !== 0) {
            // High quality scaling
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = "high";

            // Calculcate "contain" fit
            const hRatio = canvas.width / img.width;
            const vRatio = canvas.height / img.height;
            const ratio = Math.min(hRatio, vRatio);

            const centerShift_x = (canvas.width - img.width * ratio) / 2;
            const centerShift_y = (canvas.height - img.height * ratio) / 2;

            ctx.drawImage(img, 0, 0, img.width, img.height, centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
        } else {
            // Fallback rendering
            ctx.fillStyle = "#111";
            ctx.font = "bold 40px Inter, sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(`Frame ${Math.round(index)} / ${totalFrames}`, canvas.width / 2, canvas.height / 2);
        }
    };

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            const canvas = canvasRef.current;
            if (canvas) {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
                // Re-render current frame after resize
                renderFrame(currentIndex.get());
            }
        };

        window.addEventListener("resize", handleResize);
        handleResize(); // Initial size

        return () => window.removeEventListener("resize", handleResize);
    }, [images]); // Re-bind if images change (though mostly static)

    useMotionValueEvent(currentIndex, "change", (latest) => {
        // Use requestAnimationFrame for smoother updates
        requestAnimationFrame(() => renderFrame(latest));
    });

    return (
        <canvas
            ref={canvasRef}
            className="fixed top-0 left-0 w-full h-full object-contain z-0 pointer-events-none"
        />
    );
};

"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { ScrollSequence } from "@/components/ScrollSequence";
import { TextOverlay } from "@/components/TextOverlay";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-background min-h-screen">
      <Navbar />

      {/* Scroll Container */}
      <div ref={containerRef} className="relative h-[500vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <ScrollSequence progress={scrollYProgress} />
          <TextOverlay progress={scrollYProgress} />
        </div>
      </div>

      {/* Footer / Next Section Placeholder */}
      <div className="h-screen bg-background-sec flex items-center justify-center text-text-muted">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Continue the Journey</h2>
          <p>More features below...</p>
        </div>
      </div>
    </main>
  );
}

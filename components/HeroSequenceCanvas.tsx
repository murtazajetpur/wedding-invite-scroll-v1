"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion, useMotionValueEvent } from "framer-motion";
import { getFrameUrl, TOTAL_FRAMES } from "@/lib/frames";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { HeroOverlays } from "./HeroOverlays";

export function HeroSequenceCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Track scroll relative to the container for animation
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Track global scroll for fixed positioning logic
    const { scrollY } = useScroll();
    const [isFixed, setIsFixed] = useState(true);
    const [isBottom, setIsBottom] = useState(false);

    // Manual Sticky Logic
    useMotionValueEvent(scrollY, "change", (latest) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const containerHeight = rect.height;
        const windowHeight = window.innerHeight;

        // Calculate global top of container (approximate)
        // Actually, getBoundingClientRect().top tells us position relative to viewport.

        // If top > 0, we are above the section (or at start).
        // If top <= 0, we are inside or past.
        // If bottom <= windowHeight, we are at the end.

        if (rect.top <= 0 && rect.bottom >= windowHeight) {
            setIsFixed(true);
            setIsBottom(false);
        } else if (rect.bottom < windowHeight) {
            setIsFixed(false);
            setIsBottom(true);
        } else {
            // Top > 0
            setIsFixed(false);
            setIsBottom(false); // It's above viewport or just entering
        }
    });


    // Map scroll progress (0 to 1) to frame index (1 to TOTAL_FRAMES)
    const frameIndex = useTransform(scrollYProgress, [0, 1], [1, TOTAL_FRAMES]);

    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loadedCount, setLoadedCount] = useState(0);
    const prefersReducedMotion = usePrefersReducedMotion();

    // Preload images
    useEffect(() => {
        const imgs: HTMLImageElement[] = [];
        for (let i = 1; i <= TOTAL_FRAMES; i++) {
            const img = new Image();
            img.src = getFrameUrl(i);
            img.onload = () => setLoadedCount(prev => prev + 1);
            img.onerror = () => console.error(`Failed to load frame ${i}`, getFrameUrl(i));
            imgs[i] = img;
        }
        setImages(imgs);
    }, []);

    // Render loop
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d", { alpha: false });
        if (!ctx) return;

        let animationFrameId: number;

        const render = () => {
            let currentFrame = Math.round(frameIndex.get());
            currentFrame = Math.max(1, Math.min(currentFrame, TOTAL_FRAMES));

            if (prefersReducedMotion) {
                currentFrame = 1;
            }

            const img = images[currentFrame];

            const dpr = window.devicePixelRatio || 1;
            const rect = canvas.getBoundingClientRect();

            if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
                canvas.width = rect.width * dpr;
                canvas.height = rect.height * dpr;
                ctx.scale(dpr, dpr);
            }

            ctx.fillStyle = "#000";
            ctx.fillRect(0, 0, rect.width, rect.height);

            if (img && img.complete) {
                const scale = Math.min(rect.width / img.width, rect.height / img.height);
                const w = img.width * scale;
                const h = img.height * scale;
                const x = (rect.width - w) / 2;
                const y = (rect.height - h) / 2;

                ctx.drawImage(img, x, y, w, h);
            }

            animationFrameId = requestAnimationFrame(render);
        };

        render();
        return () => cancelAnimationFrame(animationFrameId);
    }, [frameIndex, images, prefersReducedMotion]);



    // Dynamic positioning class calculation
    // Default (isFixed=false, isBottom=false) -> Absolute Top (or relative flow)
    // Fixed -> Fixed Top
    // Bottom -> Absolute Bottom

    // Note: changing position from fixed to absolute might cause a visual jump if coordinates aren't perfect.
    // But for full screen hero, 'bottom-0' vs 'top-0' is usually clear.

    return (
        <div ref={containerRef} className="relative h-[1400vh] w-full bg-black">
            {/* Sticky/Fixed Viewport */}
            <div
                className={`h-screen w-screen overflow-hidden ${isFixed ? 'fixed top-0 left-0' :
                    isBottom ? 'absolute bottom-0 left-0' :
                        'absolute top-0 left-0'
                    }`}
            >
                <motion.canvas
                    ref={canvasRef}
                    className="absolute inset-0 h-full w-full object-contain pointer-events-none"
                />

                <div className="absolute inset-0 z-10">
                    <HeroOverlays scrollYProgress={scrollYProgress} />
                </div>

                {loadedCount < 20 && (
                    <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/50 backdrop-blur-sm text-ivory">
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin"></div>
                            <span className="text-xs tracking-widest uppercase">Loading Experience ({Math.round(loadedCount / TOTAL_FRAMES * 100)}%)</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

"use client";

import { motion, useTransform, MotionValue } from "framer-motion";

export interface OverlayItem {
    text: string;
    type: "subheading" | "heading" | "title";
    start: number;
    end: number;
    fadeIn: number;
    fadeOut: number;
}

// EDITABLE DATA ARRAY
export const OVERLAY_DATA: OverlayItem[] = [
    {
        text: "With the blessings of Lord Ganesha",
        type: "subheading",
        start: 0.05,
        fadeIn: 0.1,
        fadeOut: 0.2, // hold 0.1-0.2
        end: 0.25,
    },
    {
        text: "Laxmi & Mahesh",
        type: "title",
        start: 0.3,
        fadeIn: 0.35,
        fadeOut: 0.45,
        end: 0.5,
    },
    {
        text: "Request the pleasure of your company",
        type: "subheading",
        start: 0.55,
        fadeIn: 0.6,
        fadeOut: 0.7,
        end: 0.75,
    },
    {
        text: "Save the Date",
        type: "heading",
        start: 0.8,
        fadeIn: 0.85,
        fadeOut: 0.9,
        end: 0.95,
    },
];

export function HeroOverlays({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    return (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            {OVERLAY_DATA.map((item, index) => (
                <OverlaySlide key={index} item={item} progress={scrollYProgress} />
            ))}
        </div>
    );
}

function OverlaySlide({ item, progress }: { item: OverlayItem; progress: MotionValue<number> }) {
    const opacity = useTransform(
        progress,
        [item.start, item.fadeIn, item.fadeOut, item.end],
        [0, 1, 1, 0]
    );

    const y = useTransform(
        progress,
        [item.start, item.end],
        [20, 0]
    );

    const scale = item.type === 'title'
        ? useTransform(progress, [item.start, item.end], [0.95, 1.05])
        : 1;

    return (
        <motion.div
            style={{ opacity, y, scale }}
            className="absolute text-center px-4 w-full max-w-4xl"
        >
            {item.type === "subheading" && (
                <p className="text-xl md:text-2xl font-serif text-ivory tracking-wider drop-shadow-md">
                    {item.text}
                </p>
            )}
            {item.type === "title" && (
                <h1 className="text-5xl md:text-8xl font-serif text-gold mb-2 drop-shadow-lg leading-tight">
                    {item.text}
                </h1>
            )}
            {item.type === "heading" && (
                <p className="text-3xl md:text-6xl font-serif text-ivory border-y border-gold/30 py-6 inline-block drop-shadow-lg">
                    {item.text}
                </p>
            )}
        </motion.div>
    );
}

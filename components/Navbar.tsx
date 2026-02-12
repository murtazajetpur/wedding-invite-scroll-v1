"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export function Navbar() {
  const { scrollY } = useScroll();

  // Navbar becomes more opaque as user scrolls past hero
  // Assuming hero is roughly 1400vh, we start transition earlier
  const opacity = useTransform(scrollY, [0, 800], [0, 0.8]);
  const backdropBlur = useTransform(scrollY, [0, 800], ["0px", "12px"]);
  const borderOpacity = useTransform(scrollY, [0, 800], [0, 0.2]);

  return (
    <motion.nav
      style={{
        backgroundColor: useTransform(
          opacity,
          (v: number) => `rgba(10, 10, 10, ${v})`
        ),
        backdropFilter: useTransform(backdropBlur, (v: string) => `blur(${v})`),
        borderColor: useTransform(
          borderOpacity,
          (v: number) => `rgba(255, 255, 255, ${v})`
        ),
      }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 border-b border-transparent transition-colors duration-500"
    >
      <div className="text-xl font-serif text-ivory tracking-widest">
        L & M
      </div>

      <button
        onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
        className="px-6 py-2 text-sm font-sans tracking-widest text-ivory border border-gold/50 rounded-full hover:bg-gold/10 transition-all duration-300"
      >
        RSVP
      </button>
    </motion.nav>
  );
}

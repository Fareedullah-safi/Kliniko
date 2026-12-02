"use client";

import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// ⭐ Silky-smooth easing curves used by top enterprise apps
const smoothEasing = [0.22, 1, 0.36, 1];

const pageVariants = {
  initial: {
    opacity: 0,
    y: 14,
    filter: "blur(6px)",
  },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.5,
      ease: smoothEasing,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    filter: "blur(4px)",
    transition: {
      duration: 0.25,
      ease: smoothEasing,
    },
  },
};

export default function MotionWrapper({ children }) {
  const pathname = usePathname();
  const [isMounted, setIsMounted] = useState(false);

  // ⭐ Spring physics for the top scroll progress indicator
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <>
      {/* 1. Global Spring-Physics Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#1D8B8A] via-[#38bdf8] to-[#1D8B8A] origin-left z-[9999] pointer-events-none shadow-[0_0_12px_rgba(29,139,138,0.7)]"
        style={{ scaleX }}
      />

      {/* 2. Hardware-accelerated Page Transitions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          variants={pageVariants}
          initial={isMounted ? "initial" : false} // Prevents initial flash on SSR for instant SEO load
          animate="animate"
          exit="exit"
          className="w-full will-change-transform"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
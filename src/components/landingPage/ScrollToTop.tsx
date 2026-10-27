import React, { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUp } from "lucide-react";

interface LenisInstance {
  scroll: number;
  limit: number;
  progress: number;
  on: (event: string, callback: (e: LenisInstance) => void) => void;
  off: (event: string, callback: (e: LenisInstance) => void) => void;
  scrollTo: (target: number | string | HTMLElement, options?: object) => void;
}

/**
 * ScrollToTop Component
 * Floating action button with dynamic circular scroll-progress indicator ring.
 * Features a luxurious smooth spring trailing animation that follows scroll movement with momentum.
 * Synchronized with Lenis smooth inertia scrolling and native window scroll.
 * Appears after 250px of scrolling and smoothly returns user to the top.
 */
const ScrollToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const rafIdRef = useRef<number | null>(null);

  // Circular progress SVG metrics (radius 23 -> circumference ~ 144.51)
  const radius = 23;
  const circumference = 2 * Math.PI * radius;

  // Spring physics for smooth momentum trailing animation ("aktu late kore smooth transition")
  const progressMotion = useMotionValue(0);
  const smoothProgress = useSpring(progressMotion, {
    stiffness: 85,
    damping: 18,
    mass: 0.6,
    restDelta: 0.001,
  });

  const strokeDashoffset = useTransform(
    smoothProgress,
    (val) => circumference - (Math.min(100, Math.max(0, val)) / 100) * circumference
  );

  const updateProgress = useCallback(() => {
    const lenis = (window as unknown as { __lenis?: LenisInstance }).__lenis;

    let scrollTop = 0;
    let progress = 0;

    if (lenis && typeof lenis.limit === "number" && lenis.limit > 0) {
      scrollTop = lenis.scroll;
      progress = Math.min(100, Math.max(0, lenis.progress * 100));
    } else {
      scrollTop =
        window.scrollY ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;
      const scrollHeight =
        Math.max(
          document.documentElement.scrollHeight,
          document.body.scrollHeight,
        ) - window.innerHeight;

      if (scrollHeight > 0) {
        progress = Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100));
      }
    }

    setIsVisible(scrollTop > 250);
    progressMotion.set(progress);
  }, [progressMotion]);

  useEffect(() => {
    let isSubscribed = true;

    const handleScroll = () => {
      if (rafIdRef.current !== null) return;
      rafIdRef.current = requestAnimationFrame(() => {
        if (isSubscribed) {
          updateProgress();
        }
        rafIdRef.current = null;
      });
    };

    // 1. Native window scroll listener
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    // 2. Connect to Lenis if available
    let cleanupLenis: (() => void) | null = null;

    const attachLenis = () => {
      const lenis = (window as unknown as { __lenis?: LenisInstance }).__lenis;
      if (lenis && typeof lenis.on === "function") {
        const onLenis = () => {
          if (isSubscribed) {
            updateProgress();
          }
        };
        lenis.on("scroll", onLenis);
        cleanupLenis = () => {
          lenis.off("scroll", onLenis);
        };
        return true;
      }
      return false;
    };

    if (!attachLenis()) {
      // Lenis might initialize right after in parent component
      const interval = setInterval(() => {
        if (attachLenis()) {
          clearInterval(interval);
          updateProgress();
        }
      }, 100);

      // Stop polling after 3 seconds
      const timeout = setTimeout(() => clearInterval(interval), 3000);

      const onLenisReady = () => {
        clearInterval(interval);
        attachLenis();
        updateProgress();
      };
      window.addEventListener("lenis:ready", onLenisReady, { once: true });

      updateProgress();

      return () => {
        isSubscribed = false;
        clearInterval(interval);
        clearTimeout(timeout);
        window.removeEventListener("lenis:ready", onLenisReady);
        window.removeEventListener("scroll", handleScroll);
        window.removeEventListener("resize", handleScroll);
        if (rafIdRef.current !== null) {
          cancelAnimationFrame(rafIdRef.current);
        }
        cleanupLenis?.();
      };
    }

    updateProgress();

    return () => {
      isSubscribed = false;
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      cleanupLenis?.();
    };
  }, [updateProgress]);

  const scrollToTop = () => {
    const lenis = (window as unknown as { __lenis?: LenisInstance }).__lenis;

    if (lenis && typeof lenis.scrollTo === "function") {
      lenis.scrollTo(0, {
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 24,
          }}
          className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 select-none"
        >
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            title="Scroll to top"
            whileHover={{
              scale: 1.08,
              y: -3,
              boxShadow: "0 16px 32px -4px rgba(1, 50, 32, 0.55)",
            }}
            whileTap={{ scale: 0.92, y: 0 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="crisp-btn select-none group relative flex items-center justify-center w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-full bg-[#013220] text-white shadow-[0_10px_25px_-5px_rgba(1,50,32,0.4)] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#19A112]/50 cursor-pointer"
          >
            {/* SVG Circular Scroll Progress Ring */}
            <svg
              className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
              viewBox="0 0 52 52"
            >
              {/* Background Track */}
              <circle
                cx="26"
                cy="26"
                r={radius}
                className="stroke-white/20"
                strokeWidth="2.8"
                fill="transparent"
              />
              {/* Animated Progress Indicator with Smooth Spring Momentum */}
              <motion.circle
                cx="26"
                cy="26"
                r={radius}
                stroke="#19A112"
                strokeWidth="2.8"
                strokeDasharray={circumference}
                style={{ strokeDashoffset }}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>

            {/* Arrow Icon with Hover Micro-Bounce Animation */}
            <motion.div
              animate={{ y: [0, -2, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10 flex items-center justify-center text-white group-hover:text-[#FAFAFA]"
            >
              <ArrowUp className="w-5 h-5 sm:w-5.5 sm:h-5.5 stroke-[2.2] transition-transform duration-200 group-hover:-translate-y-0.5" />
            </motion.div>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTop;

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

/**
 * ScrollToTop Component
 * Floating action button with dynamic circular scroll-progress indicator ring.
 * Appears after 300px of scrolling and smoothly returns user to the top.
 */
const ScrollToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollTop = window.scrollY;
          const scrollHeight =
            document.documentElement.scrollHeight - window.innerHeight;

          setIsVisible(scrollTop > 300);

          if (scrollHeight > 0) {
            const progress = Math.min(
              100,
              Math.max(0, (scrollTop / scrollHeight) * 100),
            );
            setScrollProgress(progress);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Circular progress SVG metrics (radius 22 -> circumference ~ 138.2)
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (scrollProgress / 100) * circumference;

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
              y: -3,
              boxShadow: "0 16px 32px -4px rgba(1, 50, 32, 0.55)",
            }}
            whileTap={{ y: 0, scale: 0.95 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="crisp-btn select-none group relative flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#013220] text-white shadow-[0_10px_25px_-5px_rgba(1,50,32,0.4)] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#19A112]/50 cursor-pointer"
          >
            {/* SVG Circular Scroll Progress Ring */}
            <svg
              className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none p-0.5"
              viewBox="0 0 52 52"
            >
              {/* Background Track */}
              <circle
                cx="26"
                cy="26"
                r={radius}
                className="stroke-white/15"
                strokeWidth="2.5"
                fill="transparent"
              />
              {/* Animated Progress Indicator */}
              <circle
                cx="26"
                cy="26"
                r={radius}
                stroke="#19A112"
                strokeWidth="2.5"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
                className="transition-all duration-150 ease-out"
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

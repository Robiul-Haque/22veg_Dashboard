import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useLandingCms } from "../../hooks/useLandingCms";

/**
 * HeroSection Component
 * Displays the primary brand hero headline, role-based login CTAs,
 * and high-performance AVIF visual banner with subtle float motion.
 */
const HeroSection: React.FC = () => {
  const navigate = useNavigate();
  const cms = useLandingCms();

  const badge = cms?.hero?.badge || "22Veg";
  const headline = cms?.hero?.headline || "The Smarter Way to";
  const highlightedText = cms?.hero?.highlightedText || "Source Vegetables.";
  const subheadline =
    cms?.hero?.subheadline ||
    "22Veg connects venues and suppliers on one seamless platform for fresh produce, better prices and stronger relationships.";
  const ctaPrimary = cms?.hero?.ctaPrimary || "Venue Log In";
  const ctaSecondary = cms?.hero?.ctaSecondary || "Supplier Log In";

  // Navigation handlers
  const handleNavigateVenueLogin = () => navigate("/login?role=venue");
  const handleNavigateSupplierLogin = () => navigate("/login?role=supplier");

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-[#F6F7F4] lg:min-h-[780px] flex items-center lg:items-end"
    >
      <div className="max-w-[1920px] mx-auto w-full mt-8 md:mt-0 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-[150px] sm:pt-12 lg:pt-10 pb-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center lg:items-end">
          {/* ─────────────────────────────────────────────────────────────
              LEFT: Hero Copy & Role-based Login Buttons
             ───────────────────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 xl:col-span-6 flex flex-col items-start gap-8 lg:gap-10 z-10 py-4 lg:py-16"
          >
            {/* 22Veg Live Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#FAFAFA] border border-white shadow-[0px_2.5px_4px_0px_rgba(183,183,183,0.25)] select-none"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00BF6F] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00BF6F] ring-4 ring-[#00BF6F]/25" />
              </span>
              <span className="text-[#1A1A1A] text-xl sm:text-2xl font-medium font-['Cormorant_Garamond'] tracking-wide">
                {badge}
              </span>
            </motion.div>

            {/* Typography Heading & Subtext */}
            <div className="flex flex-col gap-5 sm:gap-6 max-w-[770px]">
              <h1 className="font-['Cormorant_Garamond'] tracking-tight leading-[1.05] sm:leading-[1.08] lg:leading-[1.02]">
                <span className="block text-[#0F172B] text-4xl sm:text-5xl md:text-6xl xl:text-7xl 2xl:text-[84px] font-normal">
                  {headline}
                </span>
                <span className="block text-[#013220] text-4xl sm:text-5xl md:text-6xl xl:text-7xl 2xl:text-[84px] font-bold italic">
                  {highlightedText}
                </span>
              </h1>

              <p className="text-[#515151] text-lg sm:text-xl md:text-2xl font-normal font-['Cormorant_Garamond'] leading-relaxed md:leading-[1.64em] max-w-[720px]">
                {subheadline}
              </p>
            </div>

            {/* Role Login CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 pt-2"
            >
              {/* Venue Log In Button */}
              <motion.button
                type="button"
                whileHover={{
                  y: -2.5,
                  boxShadow: "0 14px 28px -6px rgba(1, 50, 32, 0.28)",
                }}
                whileTap={{ y: 0, scale: 0.99 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                onClick={handleNavigateVenueLogin}
                className="crisp-btn select-none h-[56px] sm:h-[60px] px-8 sm:px-10 rounded-[18px] bg-[#013220] hover:bg-[#002214] text-white text-xl sm:text-2xl font-semibold font-['Cormorant_Garamond'] text-center shadow-lg shadow-[#013220]/15 transition-colors duration-200 cursor-pointer min-w-[210px] flex items-center justify-center"
              >
                {ctaPrimary}
              </motion.button>

              {/* Supplier Log In Button */}
              <motion.button
                type="button"
                whileHover={{
                  y: -2.5,
                  backgroundColor: "rgba(1, 50, 32, 0.06)",
                  borderColor: "#002214",
                }}
                whileTap={{ y: 0, scale: 0.99 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                onClick={handleNavigateSupplierLogin}
                className="crisp-btn select-none h-[56px] sm:h-[60px] px-8 sm:px-10 rounded-[18px] border border-[#013220] text-[#013220] text-xl sm:text-2xl font-semibold font-['Cormorant_Garamond'] text-center transition-colors duration-200 cursor-pointer min-w-[210px] bg-transparent flex items-center justify-center"
              >
                {ctaSecondary}
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Hero Image Column with Floating Animation anchored to bottom */}
          <div className="lg:col-span-6 xl:col-span-6 flex justify-center lg:justify-end items-end relative lg:-mr-12 xl:-mr-20 self-end -mb-[16px] sm:-mb-[20px]">
            {/* Main Floating Produce Bag */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full flex justify-center lg:justify-end items-end"
            >
              <motion.div
                animate={{
                  y: [0, -14, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 6,
                  ease: "easeInOut",
                }}
                className="w-full sm:w-[90%] lg:w-[125%] xl:w-[135%] 2xl:w-[145%] max-w-none lg:translate-x-6 xl:translate-x-10 block"
              >
                {/* Modern Next-Gen Picture Tag: AVIF (173KB) with PNG fallback (1.1MB) */}
                <picture>
                  <source srcSet="/heroBanner.avif" type="image/avif" />
                  <img
                    src="/heroBanner.png"
                    alt="Fresh produce basket with broccoli, peppers, squash and greens"
                    width={948}
                    height={856}
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-auto object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.10)] select-none pointer-events-none block align-bottom"
                  />
                </picture>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

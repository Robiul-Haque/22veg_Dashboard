import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const HeroSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section id="home" className="relative w-full overflow-hidden bg-stone-50/60 lg:min-h-[880px] flex items-center">
      {/* Background Subtle Gradient */}
      <div className="absolute inset-0 bg-radial-[at_20%_20%] from-emerald-50/40 via-stone-50/20 to-transparent pointer-events-none" />

      <div className="max-w-[1920px] mx-auto w-full px-4 sm:px-8 md:px-16 lg:px-24 xl:px-36 py-12 lg:pt-10 lg:pb-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">

          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 xl:col-span-6 flex flex-col items-start gap-8 lg:gap-10 z-10"
          >
            {/* 22Veg Pill Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 border border-zinc-200/80 shadow-[0px_2px_4px_0px_rgba(183,183,183,0.2)] backdrop-blur-xs"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 ring-2 ring-emerald-500/20" />
              </span>
              <span className="text-zinc-900 text-lg sm:text-xl font-medium font-['Cormorant_Garamond'] tracking-wide">
                22Veg
              </span>
            </motion.div>

            {/* Typography Heading & Subtext */}
            <div className="flex flex-col gap-5 sm:gap-6 max-w-[700px]">
              <h1 className="font-['Cormorant_Garamond'] tracking-tight leading-[1.05] sm:leading-[1.08] lg:leading-[1.1]">
                <span className="block text-[#0F172B] text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-normal">
                  The Smarter Way to
                </span>
                <span className="block text-[#013220] text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold italic font-['Cormorant_Garamond']">
                  Source Vegetables.
                </span>
              </h1>

              <p className="text-neutral-600 text-lg sm:text-xl md:text-2xl font-normal font-['Cormorant_Garamond'] leading-relaxed md:leading-9 max-w-[640px]">
                22Veg connects venues and suppliers on one seamless platform for fresh produce, better prices and stronger relationships.
              </p>
            </div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 pt-2"
            >
              {/* Venue Log In Button */}
              <motion.button
                whileHover={{ scale: 1.02, translateY: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/login?role=venue')}
                className="px-8 sm:px-12 py-3.5 sm:py-4 rounded-2xl bg-[#013220] hover:bg-[#002214] text-white text-xl sm:text-2xl font-semibold font-['Cormorant_Garamond'] text-center shadow-lg shadow-[#013220]/15 transition-all duration-200 cursor-pointer min-w-[190px]"
              >
                Venue Log In
              </motion.button>

              {/* Supplier Log In Button */}
              <motion.button
                whileHover={{ scale: 1.02, translateY: -2, backgroundColor: 'rgba(1, 50, 32, 0.05)' }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/login?role=supplier')}
                className="px-8 sm:px-12 py-3.5 sm:py-4 rounded-2xl border-2 border-[#013220] text-[#013220] text-xl sm:text-2xl font-semibold font-['Cormorant_Garamond'] text-center transition-all duration-200 cursor-pointer min-w-[190px] bg-transparent"
              >
                Supplier log in
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Hero Image Column with Floating Animation */}
          <div className="lg:col-span-6 xl:col-span-6 flex justify-center lg:justify-end relative lg:-mr-12 xl:-mr-20">

            {/* Background Decorative Glow */}
            <div className="absolute top-0 -right-20 w-[550px] h-[550px] bg-emerald-200/25 rounded-full blur-3xl pointer-events-none -z-10" />

            {/* Main Floating Produce Bag */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full flex justify-center lg:justify-end top-5"
            >
              <motion.div
                animate={{
                  y: [0, -14, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 6,
                  ease: 'easeInOut',
                }}
                className="w-full sm:w-[90%] lg:w-[125%] xl:w-[135%] 2xl:w-[145%] max-w-none lg:translate-x-6 xl:translate-x-10"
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
                    className="w-full h-auto object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.10)] select-none pointer-events-none"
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

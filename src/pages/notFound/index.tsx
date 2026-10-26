import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';
import { Home, ArrowLeft, Leaf, Compass, Sparkles } from 'lucide-react';

/**
 * NotFound (404) Page
 * 
 * Aesthetic: Aligned with Veneta (22Veg) brand identity
 * - Deep Forest Green (#013220) & Fresh Emerald accents
 * - Cormorant Garamond headings & Plus Jakarta Sans interactive elements
 * - Smooth Framer Motion animations with floating organic elements
 * - Fully responsive across mobile, tablet, and widescreen displays
 */
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const floatingVariants: Variants = {
  animate: {
    y: [0, -12, 0],
    rotate: [0, 4, -4, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

const leafFloatVariants: Variants = {
  animate: {
    y: [0, -18, 0],
    x: [0, 8, 0],
    rotate: [-8, 8, -8],
    transition: {
      duration: 7,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF9F5] flex flex-col justify-between overflow-hidden selection:bg-[#013220] selection:text-white">
      {/* ─────────────────────────────────────────────────────────────
          Ambient Decorative Background Elements
      ───────────────────────────────────────────────────────────── */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] h-[450px] bg-emerald-100/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute -bottom-24 -left-20 w-[420px] h-[420px] bg-stone-200/50 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 -right-24 w-[380px] h-[380px] bg-lime-100/30 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Floating Organic Accent 1: Leaf (Top Left) */}
      <motion.div
        variants={leafFloatVariants}
        animate="animate"
        className="hidden md:flex absolute top-24 left-[12%] text-[#245016]/25 pointer-events-none"
      >
        <Leaf className="w-16 h-16 stroke-[1.2]" />
      </motion.div>

      {/* Floating Organic Accent 2: Sparkle (Top Right) */}
      <motion.div
        variants={floatingVariants}
        animate="animate"
        className="hidden md:flex absolute top-32 right-[14%] text-[#AA8C00]/30 pointer-events-none"
      >
        <Sparkles className="w-12 h-12 stroke-[1.4]" />
      </motion.div>

      {/* ─────────────────────────────────────────────────────────────
          Header / Brand Minimalist Bar
      ───────────────────────────────────────────────────────────── */}
      <header className="w-full px-6 sm:px-12 md:px-20 py-6 flex items-center justify-between z-10">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2.5 group cursor-pointer focus:outline-none"
        >
          <img
            src="/logo.png"
            alt="22 Veg Logo"
            width={171}
            height={58}
            className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </button>

        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold font-['Plus_Jakarta_Sans'] text-[#013220] hover:text-[#245016] transition-colors duration-200"
        >
          <Compass className="w-4 h-4" />
          <span>Explore Platform</span>
        </button>
      </header>

      {/* ─────────────────────────────────────────────────────────────
          Main Hero Error Content
      ───────────────────────────────────────────────────────────── */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-8 py-12 z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-[760px] w-full mx-auto flex flex-col items-center text-center gap-6 sm:gap-8"
        >
          {/* Animated 404 Hero Display */}
          <motion.div variants={itemVariants} className="relative flex items-center justify-center select-none">
            {/* Background 404 Large Silhouette */}
            <div className="flex items-center font-['Cormorant_Garamond'] text-[120px] sm:text-[180px] md:text-[220px] font-bold text-[#013220]/10 tracking-tight leading-none">
              <span>4</span>
              {/* Floating stylized central zero with fresh vegetable motif */}
              <motion.div
                variants={floatingVariants}
                animate="animate"
                className="relative inline-flex items-center justify-center mx-2 sm:mx-4"
              >
                <span className="text-[#013220] text-[100px] sm:text-[160px] md:text-[190px]">0</span>
                <span className="absolute -top-3 sm:-top-5 text-[#245016]">
                  <Leaf className="w-8 h-8 sm:w-12 sm:h-12 fill-[#245016]/20 stroke-[1.8]" />
                </span>
              </motion.div>
              <span>4</span>
            </div>

            {/* Pill Badge Overlay */}
            <div className="absolute bottom-2 sm:bottom-4 px-4 sm:px-5 py-1.5 rounded-full bg-white/95 border border-zinc-200 shadow-md backdrop-blur-xs flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[#013220] font-['Plus_Jakarta_Sans'] text-xs sm:text-sm font-semibold tracking-wider uppercase">
                Route Not Found
              </span>
            </div>
          </motion.div>

          {/* Headline & Description */}
          <motion.div variants={itemVariants} className="flex flex-col gap-3 sm:gap-4 max-w-[620px]">
            <h1 className="text-[#013220] text-3xl sm:text-4xl md:text-5xl font-bold font-['Cormorant_Garamond'] leading-tight tracking-tight">
              Oops! This Page is Out of Season.
            </h1>
            <p className="text-neutral-600 text-base sm:text-lg md:text-xl font-normal font-['Cormorant_Garamond'] leading-relaxed max-w-[540px] mx-auto">
              The page or resource you are looking for might have been harvested, relocated, or never existed in our produce catalog.
            </p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto pt-2"
          >
            {/* Primary CTA: Back to Home */}
            <motion.button
              whileHover={{ scale: 1.02, translateY: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 sm:py-4 rounded-2xl bg-[#013220] hover:bg-[#002214] text-white text-base sm:text-lg font-semibold font-['Plus_Jakarta_Sans'] shadow-lg shadow-[#013220]/15 transition-all duration-200 cursor-pointer min-w-[190px]"
            >
              <Home className="w-5 h-5 stroke-[2]" />
              <span>Back to Home</span>
            </motion.button>

            {/* Secondary CTA: Previous Page */}
            <motion.button
              whileHover={{ scale: 1.02, translateY: -2, backgroundColor: 'rgba(1, 50, 32, 0.05)' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(-1)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 sm:py-4 rounded-2xl border border-[#013220]/40 text-[#013220] hover:border-[#013220] text-base sm:text-lg font-semibold font-['Plus_Jakarta_Sans'] transition-all duration-200 cursor-pointer min-w-[170px] bg-white/70"
            >
              <ArrowLeft className="w-5 h-5 stroke-[2]" />
              <span>Previous Page</span>
            </motion.button>
          </motion.div>
        </motion.div>
      </main>

      {/* ─────────────────────────────────────────────────────────────
          Minimalist Footer
      ───────────────────────────────────────────────────────────── */}
      <footer className="w-full py-6 px-6 sm:px-12 text-center text-xs sm:text-sm font-['Plus_Jakarta_Sans'] text-neutral-500 z-10 border-t border-black/[0.04]">
        <span>© {new Date().getFullYear()} Veneta 22Veg. Fresh produce procurement done right.</span>
      </footer>
    </div>
  );
};

export default NotFound;

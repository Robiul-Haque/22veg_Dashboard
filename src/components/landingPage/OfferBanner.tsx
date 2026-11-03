import React from "react";
import { useNavigate } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const bannerContainerVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 32 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.15,
      delayChildren: 0.15,
    },
  },
};

const childVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

/**
 * OfferBanner Component
 * Call-to-action banner highlighting the 60-day free subscription launch offer
 * with ambient glow effects and trial signup navigation.
 */
const OfferBanner: React.FC = () => {
  const navigate = useNavigate();

  // Navigate to account-type so users can choose between Venue or Supplier for the trial offer
  const handleStartTrial = () => {
    navigate("/account-type?from=offer");
  };

  return (
    <section
      id="pricing"
      className="w-full relative py-12 sm:py-16 md:py-20 lg:py-24 bg-white overflow-hidden"
    >
      <div className="max-w-[1920px] mx-auto px-4 sm:px-8 md:px-16 lg:px-24 xl:px-36 2xl:px-44">
        <motion.div
          variants={bannerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="relative w-full bg-[#013220] rounded-[32px] sm:rounded-[44px] md:rounded-[56px] py-14 sm:py-16 md:py-20 lg:py-24 px-6 sm:px-12 md:px-16 flex flex-col items-center justify-center text-center gap-8 sm:gap-10 md:gap-12 overflow-hidden shadow-[0_25px_60px_-15px_rgba(1,50,32,0.35)] border border-emerald-900/40"
        >
          {/* Subtle Ambient Background Light & Glow Rings */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[900px] h-[350px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -top-32 -right-32 w-80 h-80 bg-[#18A011]/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-emerald-400/10 rounded-full blur-2xl pointer-events-none" />

          {/* Shimmering Animated Decorative Rays */}
          <motion.div
            animate={{
              opacity: [0.2, 0.45, 0.2],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-0 bg-radial-[at_50%_40%] from-emerald-400/15 via-transparent to-transparent pointer-events-none"
          />

          {/* Heading Content Group */}
          <div className="relative z-10 flex flex-col items-center gap-4 sm:gap-5 md:gap-6 max-w-[1100px] mx-auto">
            {/* Top Subtitle / Tag */}
            <motion.div
              variants={childVariants}
              className="inline-flex items-center gap-2"
            >
              <span className="text-white text-base sm:text-lg md:text-xl lg:text-2xl font-bold font-['Cormorant_Garamond'] uppercase">
                LIMITED LAUNCH OFFER
              </span>
            </motion.div>

            {/* Main Punchline Header */}
            <motion.h2
              variants={childVariants}
              className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[64px] font-bold font-['Cormorant_Garamond'] leading-[1.1] sm:leading-[1.15] md:leading-[1.2] lg:leading-[72px] tracking-tight uppercase px-2"
            >
              60 DAYS FREE SUBSCRIPTION
            </motion.h2>
          </div>

          {/* CTA Button */}
          <motion.div variants={childVariants} className="relative z-10">
            <motion.button
              type="button"
              whileHover={{
                y: -2.5,
                boxShadow: "0 14px 30px -4px rgba(24, 160, 17, 0.6)",
              }}
              whileTap={{ y: 0, scale: 0.99 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              onClick={handleStartTrial}
              className="crisp-btn select-none group inline-flex items-center justify-center gap-3 px-7 sm:px-8 md:px-9 py-3 sm:py-3.5 md:py-4 bg-[#18A011] hover:bg-[#158f0f] rounded-2xl text-white text-lg sm:text-xl md:text-2xl font-semibold font-['Cormorant_Garamond'] shadow-[0_8px_20px_rgba(24,160,17,0.4)] transition-colors duration-200 cursor-pointer border border-[#18A011]/30"
            >
              <span className="leading-none tracking-wide">
                Start Free Trial
              </span>
              <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default OfferBanner;

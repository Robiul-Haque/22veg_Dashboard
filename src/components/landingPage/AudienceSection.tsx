import React from "react";
import { useNavigate } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import { Check, ArrowRight, Building2, Truck } from "lucide-react";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const floatingProduceVariants: Variants = {
  animate: {
    y: [0, -10, 0],
    rotate: [0, 1.5, -1, 0],
    transition: {
      duration: 7,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

/**
 * AudienceSection Component
 * Highlights value propositions for both Venues and Suppliers with
 * dual interactive cards, checklists, and direct registration CTAs.
 */
const AudienceSection: React.FC = () => {
  const navigate = useNavigate();

  // Navigation handlers
  const handleNavigateVenueSignup = () => navigate("/signup/venue");
  const handleNavigateSupplierSignup = () => navigate("/signup/supplier");

  const venueFeatures: string[] = [
    "Wide range of quality products",
    "Transparent Pricing",
    "Reliable on-time delivery",
    "Easy reorder & tracking",
  ];

  const supplierFeatures: string[] = [
    "Verified venue network",
    "Fair and transparent platform",
    "Faster order management",
    "Grow your business",
  ];

  return (
    <section
      id="audience-section"
      className="w-full relative overflow-hidden bg-white py-20 sm:py-24 md:py-28 lg:py-32"
    >
      <div className="max-w-[1920px] mx-auto px-4 sm:px-8 md:px-16 lg:px-20 xl:px-32 2xl:px-36">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-col items-center gap-14 sm:gap-16 lg:gap-20"
        >
          {/* Section Header */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center text-center max-w-[974px] mx-auto gap-4 sm:gap-5"
          >
            <h2 className="text-[#013220] text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold font-['Cormorant_Garamond'] leading-tight sm:leading-[1.15] lg:leading-[64px] tracking-tight">
              Venues. Suppliers. Together.
            </h2>
            <p className="text-neutral-600 text-lg sm:text-xl md:text-2xl font-medium font-['Cormorant_Garamond'] leading-relaxed sm:leading-8 md:leading-9 max-w-[720px]">
              Everything you need to simplify sourcing and grow your business.
            </p>
          </motion.div>

          {/* Dual Cards Container */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-7 xl:gap-8 items-stretch">
            {/* CARD 1: Venue Account */}
            <motion.div
              variants={itemVariants}
              whileHover="hover"
              className="group relative bg-[#F6F7F4] rounded-[24px] p-6 sm:p-8 md:p-10 lg:p-9 xl:p-11 flex flex-col justify-between overflow-hidden border border-[#E6EBE9]/70 shadow-[0px_4px_24px_rgba(1,50,32,0.03)] transition-shadow duration-500 hover:shadow-[0px_20px_45px_rgba(1,50,32,0.08)] min-h-[460px] sm:min-h-[480px]"
            >
              {/* Subtle card glow on hover */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-100/30 rounded-full blur-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              {/* Produce Plate & Leaves Imagery */}
              <motion.div
                variants={floatingProduceVariants}
                animate="animate"
                className="pointer-events-none select-none absolute right-[-40px] sm:right-[-25px] md:right-[-20px] lg:right-[-35px] xl:right-[-20px] bottom-[-20px] sm:bottom-[-15px] lg:bottom-[-20px] w-[260px] sm:w-[320px] md:w-[360px] lg:w-[330px] xl:w-[390px] h-auto z-0 opacity-40 sm:opacity-50 md:opacity-75 lg:opacity-85 xl:opacity-100 transition-all duration-700 group-hover:scale-105"
              >
                <picture>
                  <source srcSet="/Venue_Account_card.avif" type="image/avif" />
                  <img
                    src="/Venue Account_card.png"
                    alt="Fresh salad vegetables in bowl with basil leaves"
                    width={363}
                    height={397}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto object-contain drop-shadow-[0_24px_32px_rgba(0,0,0,0.14)]"
                  />
                </picture>
              </motion.div>

              {/* Card Content (z-10) */}
              <div className="relative z-10 flex flex-col gap-6 sm:gap-7 max-w-full lg:max-w-[62%] xl:max-w-[58%]">
                {/* Header: Icon + Title */}
                <div className="flex items-center gap-4 sm:gap-5">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 lg:w-[68px] lg:h-[68px] rounded-full bg-[#245016] text-white flex items-center justify-center shadow-md shadow-[#245016]/25 shrink-0 group-hover:scale-105 transition-transform duration-300">
                    <Building2 className="w-7 h-7 sm:w-8 sm:h-8 stroke-[1.6]" />
                  </div>
                  <h3 className="text-[#1E293B] text-2xl sm:text-3xl lg:text-[32px] font-bold font-['Cormorant_Garamond'] leading-snug">
                    Venue Account
                  </h3>
                </div>

                {/* Description */}
                <p className="text-[#013220] text-base sm:text-lg font-normal font-['Cormorant_Garamond'] leading-relaxed">
                  Source fresh vegetables faster, compare supplier prices, and
                  place orders with confidence – all in one place.
                </p>

                {/* Features Checklist */}
                <ul className="flex flex-col gap-3.5 sm:gap-4 pt-1">
                  {venueFeatures.map((feature, idx) => (
                    <motion.li
                      key={feature}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + idx * 0.08, duration: 0.4 }}
                      className="flex items-center gap-3.5"
                    >
                      <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#013220] text-white flex items-center justify-center shrink-0 shadow-xs">
                        <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.4]" />
                      </div>
                      <span className="text-[#013220] text-base sm:text-[17px] font-normal font-['Cormorant_Garamond'] leading-snug">
                        {feature}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Bottom CTA Button */}
              <div className="relative z-10 pt-7 sm:pt-8 mt-auto">
                <motion.button
                  type="button"
                  whileHover={{
                    y: -2,
                    x: 2,
                    boxShadow: "0 8px 20px -4px rgba(36, 80, 22, 0.25)",
                  }}
                  whileTap={{ y: 0, scale: 0.99 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  onClick={handleNavigateVenueSignup}
                  className="crisp-btn select-none inline-flex items-center justify-center gap-3 px-6 sm:px-7 py-3 rounded-2xl border border-[#245016] text-[#245016] bg-transparent hover:bg-[#245016] hover:text-white text-lg sm:text-xl font-semibold font-['Cormorant_Garamond'] transition-colors duration-200 shadow-xs cursor-pointer group/btn"
                >
                  <span>Register as a Venue</span>
                  <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover/btn:translate-x-1" />
                </motion.button>
              </div>
            </motion.div>

            {/* CARD 2: Supplier Account */}
            <motion.div
              variants={itemVariants}
              whileHover="hover"
              className="group relative bg-[#F6F7F4] rounded-[24px] p-6 sm:p-8 md:p-10 lg:p-9 xl:p-11 flex flex-col justify-between overflow-hidden border border-[#E6EBE9]/70 shadow-[0px_4px_24px_rgba(1,50,32,0.03)] transition-shadow duration-500 hover:shadow-[0px_20px_45px_rgba(1,50,32,0.08)] min-h-[460px] sm:min-h-[480px]"
            >
              {/* Subtle card glow on hover */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-lime-100/30 rounded-full blur-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              {/* Wooden Crate Produce Imagery */}
              <motion.div
                variants={floatingProduceVariants}
                animate="animate"
                className="pointer-events-none select-none absolute right-[-35px] sm:right-[-20px] md:right-[-15px] lg:right-[-35px] xl:right-[-15px] bottom-[-20px] sm:bottom-[-15px] lg:bottom-[-20px] w-[270px] sm:w-[330px] md:w-[370px] lg:w-[340px] xl:w-[400px] h-auto z-0 opacity-40 sm:opacity-50 md:opacity-75 lg:opacity-85 xl:opacity-100 transition-all duration-700 group-hover:scale-105"
              >
                <picture>
                  <source
                    srcSet="/Supplier_Account_card.avif"
                    type="image/avif"
                  />
                  <img
                    src="/Supplier Account_card.png"
                    alt="Fresh vegetables in wooden crate box"
                    width={422}
                    height={414}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto object-contain drop-shadow-[0_24px_32px_rgba(0,0,0,0.14)]"
                  />
                </picture>
              </motion.div>

              {/* Card Content (z-10) */}
              <div className="relative z-10 flex flex-col gap-6 sm:gap-7 max-w-full lg:max-w-[62%] xl:max-w-[58%]">
                {/* Header: Icon + Title */}
                <div className="flex items-center gap-4 sm:gap-5">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 lg:w-[68px] lg:h-[68px] rounded-full bg-[#245016] text-white flex items-center justify-center shadow-md shadow-[#245016]/25 shrink-0 group-hover:scale-105 transition-transform duration-300">
                    <Truck className="w-7 h-7 sm:w-8 sm:h-8 stroke-[1.6]" />
                  </div>
                  <h3 className="text-[#1E293B] text-2xl sm:text-3xl lg:text-[32px] font-bold font-['Cormorant_Garamond'] leading-snug">
                    Supplier Account
                  </h3>
                </div>

                {/* Description */}
                <p className="text-[#013220] text-base sm:text-lg font-normal font-['Cormorant_Garamond'] leading-relaxed">
                  Grow your business, reach more venues, and manage orders
                  effortlessly.
                </p>

                {/* Features Checklist */}
                <ul className="flex flex-col gap-3.5 sm:gap-4 pt-1">
                  {supplierFeatures.map((feature, idx) => (
                    <motion.li
                      key={feature}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + idx * 0.08, duration: 0.4 }}
                      className="flex items-center gap-3.5"
                    >
                      <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#013220] text-white flex items-center justify-center shrink-0 shadow-xs">
                        <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.4]" />
                      </div>
                      <span className="text-[#013220] text-base sm:text-[17px] font-normal font-['Cormorant_Garamond'] leading-snug">
                        {feature}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Bottom CTA Button */}
              <div className="relative z-10 pt-7 sm:pt-8 mt-auto">
                <motion.button
                  type="button"
                  whileHover={{
                    y: -2,
                    x: 2,
                    boxShadow: "0 8px 20px -4px rgba(36, 80, 22, 0.25)",
                  }}
                  whileTap={{ y: 0, scale: 0.99 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  onClick={handleNavigateSupplierSignup}
                  className="crisp-btn select-none inline-flex items-center justify-center gap-3 px-6 sm:px-7 py-3 rounded-2xl border border-[#245016] text-[#245016] bg-transparent hover:bg-[#245016] hover:text-white text-lg sm:text-xl font-semibold font-['Cormorant_Garamond'] transition-colors duration-200 shadow-xs cursor-pointer group/btn"
                >
                  <span>Register as a Supplier</span>
                  <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover/btn:translate-x-1" />
                </motion.button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AudienceSection;

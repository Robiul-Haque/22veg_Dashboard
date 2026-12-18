import React from "react";
import { motion, type Variants } from "framer-motion";
import { ClipboardList, Files, ShoppingCart, Truck, Check } from "lucide-react";
import { useLandingCms } from "../../hooks/useLandingCms";
interface StepItem {
  id: number;
  title: string;
  description: string;
  icon: React.ElementType;
}

const stepsData: StepItem[] = [
  {
    id: 1,
    title: "Create your Order",
    description:
      "Create your order in a few clicks using product lists, previous orders, or custom templates.",
    icon: ClipboardList,
  },
  {
    id: 2,
    title: "Compare Suppliers",
    description:
      "Instantly compare available products and prices from trusted suppliers.",
    icon: Files,
  },
  {
    id: 3,
    title: "Place Orders",
    description: "Choose the best supplier and place your order securely.",
    icon: ShoppingCart,
  },
  {
    id: 4,
    title: "Convenient Deliveries",
    description: "Reliable deliveries, better planning",
    icon: Truck,
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.1,
    },
  },
};

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

/**
 * HowItWorks Component
 * Step-by-step interactive workflow detailing the 4-step ordering process
 * from order creation to scheduled delivery.
 */
const HowItWorks: React.FC = () => {
  const cms = useLandingCms();

  const displaySteps = stepsData.map((s, idx) => {
    const cmsItem = cms?.steps?.[idx];
    if (cmsItem) {
      return {
        ...s,
        title: cmsItem.title || s.title,
        description: cmsItem.description || s.description,
      };
    }
    return s;
  });

  return (
    <section
      id="how-it-works"
      className="w-full relative py-20 sm:py-24 md:py-28 lg:py-32 bg-[#FAFAFA] overflow-hidden"
    >
      <div className="max-w-[1920px] mx-auto px-4 sm:px-8 md:px-14 lg:px-20 xl:px-32 2xl:px-36">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-col items-center gap-14 sm:gap-16 lg:gap-20"
        >
          {/* Section Header */}
          <motion.div
            variants={headerVariants}
            className="flex flex-col items-center text-center max-w-[974px] mx-auto gap-3 sm:gap-4"
          >
            <span className="text-[#AA8C00] text-lg sm:text-xl md:text-2xl font-semibold font-['Cormorant_Garamond'] uppercase">
              HOW 22VEG WORKS
            </span>
            <h2 className="text-[#013220] text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold font-['Cormorant_Garamond'] leading-tight sm:leading-[1.15] lg:leading-[64px] tracking-tight">
              Simple Steps. Seamless Experience.
            </h2>
          </motion.div>

          {/* Steps Grid with Connecting Horizontal Dotted Arrows */}
          <div className="w-full relative">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 sm:gap-8 lg:gap-5 xl:gap-7 items-stretch">
              {displaySteps.map((step, idx) => {
                const isLast = idx === stepsData.length - 1;

                return (
                  <div key={step.id} className="relative flex flex-col">
                    {/* Step Card */}
                    <motion.div
                      variants={cardVariants}
                      whileHover={{
                        y: -8,
                        boxShadow: "0 20px 35px -10px rgba(1, 50, 32, 0.08)",
                        borderColor: "rgba(36, 80, 22, 0.35)",
                      }}
                      className="group relative flex-1 bg-white rounded-2xl sm:rounded-3xl border border-gray-200/90 p-7 sm:p-8 flex flex-col items-center text-center transition-all duration-300 shadow-[0_4px_16px_rgba(0,0,0,0.02)] min-h-[310px] sm:min-h-[330px]"
                    >
                      {/* Step Number Badge positioned at Top-Right of Card */}
                      <motion.div
                        whileHover={{ scale: 1.15, rotate: 5 }}
                        className="absolute -top-3.5 -right-3.5 sm:-top-4 sm:-right-4 w-8 h-8 sm:w-9 sm:h-9 bg-[#245016] text-white rounded-full flex items-center justify-center shadow-md shadow-[#245016]/25 border-2 border-white z-20 group-hover:bg-[#013220] transition-colors duration-200"
                      >
                        <span className="text-white text-base sm:text-lg font-bold font-['Cormorant_Garamond'] leading-none">
                          {step.id}
                        </span>
                      </motion.div>

                      {/* Icon Section with Custom Illustrated Details */}
                      <div className="w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center mb-5 sm:mb-6 text-[#245016] transition-transform duration-300 group-hover:scale-110">
                        {step.id === 1 && (
                          <div className="relative">
                            <ClipboardList className="w-20 h-20 sm:w-24 sm:h-24 stroke-[1.4]" />
                          </div>
                        )}

                        {step.id === 2 && (
                          <div className="relative flex items-center justify-center">
                            {/* Two Documents with Opposing Compare Arrows */}
                            <Files className="w-20 h-20 sm:w-24 sm:h-24 stroke-[1.4]" />
                          </div>
                        )}

                        {step.id === 3 && (
                          <div className="relative">
                            <ShoppingCart className="w-20 h-20 sm:w-24 sm:h-24 stroke-[1.4]" />
                            <div className="absolute -top-1 -right-1 w-8 h-8 rounded-full border-2 border-[#245016] bg-white flex items-center justify-center">
                              <Check className="w-5 h-5 text-[#245016] stroke-[2.5]" />
                            </div>
                          </div>
                        )}

                        {step.id === 4 && (
                          <div className="relative">
                            <Truck className="w-20 h-20 sm:w-24 sm:h-24 stroke-[1.4]" />
                            {/* Speed / motion lines on left */}
                            <div className="absolute left-[-10px] top-[40%] flex flex-col gap-1">
                              <span className="w-3.5 h-[2px] bg-[#245016] rounded-full" />
                              <span className="w-5 h-[2px] bg-[#245016] rounded-full" />
                              <span className="w-2.5 h-[2px] bg-[#245016] rounded-full" />
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Step Title */}
                      <h3 className="text-[#0F172A] text-lg sm:text-xl font-bold font-['Cormorant_Garamond'] leading-snug mb-2.5 sm:mb-3">
                        {step.title}
                      </h3>

                      {/* Step Description */}
                      <p className="text-neutral-600 text-sm sm:text-base font-normal font-['Cormorant_Garamond'] leading-relaxed max-w-[280px]">
                        {step.description}
                      </p>
                    </motion.div>

                    {/* Connecting Dotted Line & Arrow between steps for Large Screens */}
                    {!isLast && (
                      <div className="hidden lg:flex absolute -right-3.5 xl:-right-4 top-[50%] -translate-y-1/2 w-10 xl:w-20 items-center justify-center z-10 pointer-events-none">
                        <img
                          src="/Icon/howitworksection.png"
                          alt="Next step arrow indicator"
                          width={92}
                          height={15}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;

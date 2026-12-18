import React from "react";
import { motion, type Variants } from "framer-motion";
import {
  Clock,
  CalendarCheck,
  Truck,
  ShieldCheck,
  PoundSterling,
} from "lucide-react";
import { useLandingCms } from "../../hooks/useLandingCms";

interface FeatureItem {
  id: number;
  title: string;
  description: string;
  icon: React.ElementType;
  isPound?: boolean;
}

const featuresData: FeatureItem[] = [
  {
    id: 1,
    title: "Better Prices",
    description:
      "Quickly compare supplier pricing and choose the best option for every order.",
    icon: PoundSterling,
    isPound: true,
  },
  {
    id: 2,
    title: "Save Time",
    description: "Reduce hours spent on calls, texts and chasing suppliers.",
    icon: Clock,
  },
  {
    id: 3,
    title: "Less Admin",
    description: "All your orders, documents and history in one place.",
    icon: CalendarCheck,
  },
  {
    id: 4,
    title: "On-Time Delivery",
    description: "Reliable deliveries, better planning",
    icon: Truck,
  },
  {
    id: 5,
    title: "Trusted Network",
    description: "Only verified suppliers. Reliable quality, every time",
    icon: ShieldCheck,
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const featureVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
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
 * FeaturesSection Component
 * Grid showcasing core benefits for venues: better prices, time saved,
 * reduced admin work, on-time deliveries, and verified suppliers.
 */
const FeaturesSection: React.FC = () => {
  const cms = useLandingCms();

  const displayFeatures = featuresData.map((f, idx) => {
    const cmsItem = cms?.features?.[idx];
    if (cmsItem) {
      return {
        ...f,
        title: cmsItem.title || f.title,
        description: cmsItem.description || f.description,
      };
    }
    return f;
  });

  return (
    <section
      id="features-section"
      className="w-full relative py-16 sm:py-20 md:py-24 lg:py-28 bg-white overflow-hidden"
    >
      <div className="max-w-[1920px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-32">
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
              WHY VENUES CHOOSE 22VEG
            </span>
            <h2 className="text-[#013220] text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold font-['Cormorant_Garamond'] leading-tight sm:leading-[1.15] lg:leading-[64px] tracking-tight">
              Smarter ordering for modern hospitality teams.
            </h2>
          </motion.div>

          {/* Features Row / Grid */}
          <div className="w-full">
            <div className="flex flex-col sm:grid sm:grid-cols-2 md:grid-cols-3 lg:flex lg:flex-row items-stretch justify-between gap-8 sm:gap-6 lg:gap-0">
              {displayFeatures.map((feature, idx) => {
                const IconComponent = feature.icon;
                const isLast = idx === displayFeatures.length - 1;

                return (
                  <React.Fragment key={feature.id}>
                    {/* Feature Item Card */}
                    <motion.div
                      variants={featureVariants}
                      whileHover={{ y: -5 }}
                      className="group flex-1 flex flex-col items-start gap-3 px-3 sm:px-4 lg:px-5 xl:px-6 transition-transform duration-300"
                    >
                      {/* Icon + Title Row */}
                      <div className="flex items-center gap-3.5 sm:gap-4">
                        {/* Circular/Custom Outlined Green Icon Container */}
                        <div className="w-12 h-12 rounded-full border-[2px] border-[#013220] flex items-center justify-center shrink-0 text-[#013220] group-hover:bg-[#013220] group-hover:text-white transition-all duration-300 shadow-xs">
                          {feature.isPound ? (
                            <span className="text-2xl font-bold font-['Cormorant_Garamond'] leading-none">
                              £
                            </span>
                          ) : (
                            <IconComponent className="w-6 h-6 stroke-[1.8]" />
                          )}
                        </div>

                        {/* Title */}
                        <h3 className="text-[#171515] text-xl sm:text-2xl font-semibold font-['Cormorant_Garamond'] leading-tight whitespace-nowrap">
                          {feature.title}
                        </h3>
                      </div>

                      {/* Description */}
                      <p className="text-[#171515] text-sm sm:text-[14px] font-normal font-['Cormorant_Garamond'] leading-[22px] pt-1">
                        {feature.description}
                      </p>
                    </motion.div>

                    {/* Vertical Divider Line for Large Screens matching Figma Node #552:1171 (134px #CECECE) */}
                    {!isLast && (
                      <div className="hidden lg:flex self-center items-center justify-center shrink-0 px-1 xl:px-2">
                        <div className="w-[1px] h-[134px] bg-[#CECECE]" />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;

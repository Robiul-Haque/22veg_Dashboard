import React from 'react';
import { motion } from 'framer-motion';
import { Stepper } from './Stepper';

interface StepLayoutProps {
  role: 'venue' | 'supplier';
  currentStepIndex: number;
  totalSteps: number;
  title: string;
  description: string;
  children: React.ReactNode;
}

export const StepLayout: React.FC<StepLayoutProps> = ({ role, currentStepIndex, totalSteps, title, description, children }) => {
  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col justify-center py-6 md:py-8 px-4 sm:px-6 lg:px-8">
      <div 
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
        className="mx-auto w-full max-w-6xl bg-white p-6 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.02)] border border-[#E2E8F0] rounded-[24px] font-cormorant"
      >
        {/* Title and Subtitle at Top Left */}
        <div className="text-left mb-4">
          <h2 
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-[28px] sm:text-[32px] md:text-[36px] font-bold text-[#171515] font-cormorant leading-tight"
          >
            {title}
          </h2>
          <p className="text-[15px] sm:text-[16px] font-normal text-[#515151] mt-1.5">
            {description}
          </p>
        </div>

        {/* Progress Bar Line */}
        <div className="relative w-full h-[4px] bg-[#F1F5F9] my-4 rounded-full overflow-hidden">
          <motion.div 
            initial={false}
            animate={{ width: `${((currentStepIndex + 1) / totalSteps) * 100}%` }}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
            className="h-full bg-primary-green rounded-full"
          />
        </div>

        {/* Stepper */}
        <Stepper currentStep={currentStepIndex} totalSteps={totalSteps} role={role} />

        {/* Content Wrapper */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
};

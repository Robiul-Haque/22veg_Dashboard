import React from 'react';
import { motion } from 'framer-motion';

interface StepperProps {
  currentStep: number;
  totalSteps: number;
}

export const Stepper: React.FC<StepperProps> = ({ currentStep, totalSteps }) => {
  return (
    <div className="w-full mb-8">
      <div className="flex justify-between items-center mb-2">
        {Array.from({ length: totalSteps }).map((_, index) => {
          const isActive = index <= currentStep;
          return (
            <div key={index} className="flex-1 flex items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors duration-300 ${
                  isActive ? 'bg-primary-green text-white' : 'bg-gray-200 text-neutral-gray'
                }`}
              >
                {index + 1}
              </div>
              {index < totalSteps - 1 && (
                <div className="flex-1 h-1 mx-2 bg-border-light rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-primary-green"
                    initial={{ width: 0 }}
                    animate={{ width: isActive && index < currentStep ? '100%' : '0%' }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="text-center text-sm text-neutral-gray mt-4">
        Step {currentStep + 1} of {totalSteps}
      </div>
    </div>
  );
};

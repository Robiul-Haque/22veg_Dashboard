import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface AuthNavigationProps {
  onBack: () => void;
  onNext: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
}

export const AuthNavigation: React.FC<AuthNavigationProps> = ({
  onBack,
  onNext,
  isFirstStep,
  isLastStep,
}) => {
  return (
    <div className="flex justify-between items-center mt-8 pt-6 border-t border-border-light">
      <motion.button
        whileHover={isFirstStep ? {} : { scale: 1.02 }}
        whileTap={isFirstStep ? {} : { scale: 0.98 }}
        type="button"
        onClick={onBack}
        disabled={isFirstStep}
        className={`flex items-center px-6 py-2.5 text-sm font-medium border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-neutral-dark ${
          isFirstStep 
            ? 'text-neutral-gray bg-gray-50 border-border-light cursor-not-allowed opacity-50' 
            : 'text-neutral-dark bg-white border-border-light hover:bg-gray-50 cursor-pointer'
        }`}
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </motion.button>
      
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="button"
        onClick={onNext}
        className="flex items-center px-6 py-2.5 text-sm font-medium text-white bg-neutral-dark rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-neutral-dark transition-colors cursor-pointer"
      >
        {isLastStep ? 'Complete' : 'Next'}
        {!isLastStep && <ArrowRight className="w-4 h-4 ml-2" />}
      </motion.button>
    </div>
  );
};

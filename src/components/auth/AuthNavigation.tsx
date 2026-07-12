import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface AuthNavigationProps {
  onBack: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
  onSkip?: () => void;
  primaryButtonText?: string;
}

export const AuthNavigation: React.FC<AuthNavigationProps> = ({ onBack, isLastStep, onSkip, primaryButtonText }) => {
  return (
    <div className="flex justify-between items-center mt-8">
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="button"
        onClick={onBack}
        className="flex items-center px-5 py-2 text-[18px] font-bold text-gray-700 bg-white border border-[#E2E8F0] rounded-lg hover:bg-gray-50 cursor-pointer transition-colors shadow-sm"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </motion.button>

      <div className="flex items-center space-x-3">
        {onSkip && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={onSkip}
            className="flex items-center px-5 py-2 text-[18px] font-bold text-primary-green bg-white border border-primary-green hover:bg-primary-green/5 cursor-pointer transition-colors shadow-sm"
          >
            Skip
          </motion.button>
        )}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="flex items-center px-5 py-2 text-[18px] font-bold text-white bg-forest-green hover:bg-forest-green-hover rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-forest-green transition-colors cursor-pointer shadow-sm"
        >
          {primaryButtonText || (isLastStep ? 'Complete' : 'Continue')}
          {!primaryButtonText && !isLastStep && <ArrowRight className="w-4 h-4 ml-2" />}
        </motion.button>
      </div>
    </div>
  );
};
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
    <div className="min-h-screen bg-bg-light flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-2xl">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-neutral-dark">
          {role === 'venue' ? 'Register your Venue' : 'Register as a Supplier'}
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-2xl">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-border-light rounded-2xl">
          <Stepper currentStep={currentStepIndex} totalSteps={totalSteps} />

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 22 }}
          >
            <div className="mb-6 text-left">
              <h3 className="text-xl font-bold text-neutral-dark">{title}</h3>
              <p className="text-sm text-neutral-gray mt-1">{description}</p>
            </div>

            <div className="space-y-6">
              {children}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

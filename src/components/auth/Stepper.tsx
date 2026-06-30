import React from 'react';
import { motion } from 'framer-motion';
import { Building, User, ClipboardList, Wallet, Clock, ArrowLeftRight, Users, Check } from 'lucide-react';

interface StepperProps {
  currentStep: number;
  totalSteps: number;
}

const steps = [
  { label: 'Company', icon: Building },
  { label: 'Account owner', icon: User },
  { label: 'Orders & delivery', icon: ClipboardList },
  { label: 'Finance', icon: Wallet },
  { label: 'Delivery Times', icon: Clock },
  { label: 'Trade references', icon: ArrowLeftRight },
  { label: 'Invite team', icon: Users },
  { label: 'Finish', icon: Check },
];

export const Stepper: React.FC<StepperProps> = ({ currentStep }) => {
  return (
    <div className="w-full mt-6 mb-8 pt-4 overflow-x-auto scrollbar-none pb-2">
      <div className="flex justify-between items-start min-w-[1100px] xl:min-w-0">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;

          return (
            <div key={index} className="flex flex-col items-center flex-1">
              {/* Circle Wrapper */}
              <motion.div
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="relative cursor-pointer mb-1"
              >
                {/* Active Outer Ring Pulse */}
                {isActive && (
                  <motion.div
                    layoutId="activeRing"
                    className="absolute -inset-1 rounded-full bg-[#16A34A]/10 border border-[#16A34A]/25"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1.15 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  />
                )}
                
                {/* Circle */}
                <div
                  className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 shadow-sm ${
                    isActive
                      ? 'bg-[#16A34A] text-white shadow-md shadow-[#16A34A]/20'
                      : isCompleted
                      ? 'bg-[#16A34A] text-white'
                      : 'bg-[#F8FAFC] border border-[#E2E8F0] text-gray-700 hover:bg-[#F1F5F9] hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </motion.div>

              {/* Label */}
              <motion.span
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                animate={{ 
                  color: isActive ? '#16A34A' : '#171515',
                  scale: isActive ? 1.02 : 1.0,
                  y: isActive ? 1 : 0
                }}
                transition={{ duration: 0.3 }}
                className="mt-2 text-center text-[16px] font-medium leading-tight whitespace-nowrap cursor-default select-none"
              >
                {step.label}
              </motion.span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
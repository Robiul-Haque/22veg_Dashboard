import React from 'react';
import { motion } from 'framer-motion';
import { Building, User, ClipboardList, Wallet, CreditCard, Clock, ArrowLeftRight, Users, Check } from 'lucide-react';

interface StepperProps {
  currentStep: number;
  totalSteps: number;
  role?: 'venue' | 'supplier';
}

const venueSteps = [
  { label: 'Company', icon: Building },
  { label: 'Account owner', icon: User },
  { label: 'Orders & delivery', icon: ClipboardList },
  { label: 'Finance', icon: Wallet },
  { label: 'Payment', icon: CreditCard },
  { label: 'Delivery Times', icon: Clock },
  { label: 'Trade references', icon: ArrowLeftRight },
  { label: 'Invite team', icon: Users },
  { label: 'Finish', icon: Check },
];

const supplierSteps = [
  { label: 'Company', icon: Building },
  { label: 'Account owner', icon: User },
  { label: 'Finance', icon: Wallet },
  { label: 'Payment', icon: CreditCard },
  { label: 'Delivery', icon: Clock },
  { label: 'Invite team', icon: Users },
  { label: 'Finish', icon: Check },
];

export const Stepper: React.FC<StepperProps> = ({ currentStep, role = 'venue' }) => {
  const steps = role === 'supplier' ? supplierSteps : venueSteps;
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (containerRef.current) {
      const activeElement = containerRef.current.querySelector('[data-active="true"]');
      if (activeElement) {
        activeElement.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center',
        });
      }
    }
  }, [currentStep]);

  return (
    <div
      ref={containerRef}
      className="w-full mt-6 mb-8 pt-4 overflow-x-auto scrollbar-none pb-2 scroll-smooth snap-x snap-mandatory px-0"
    >
      <div className="flex items-start justify-start md:justify-between w-full">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;

          return (
            <div
              key={index}
              data-active={isActive}
              className="flex flex-col items-center w-1/3 min-w-[33.33%] md:w-auto md:min-w-0 md:flex-1 shrink-0 snap-center"
            >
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
                    className="absolute -inset-1 rounded-full bg-forest-green/10 border border-forest-green/25"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1.15 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  />
                )}

                <div
                  className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 shadow-sm ${isActive
                    ? 'bg-forest-green text-white shadow-md shadow-forest-green/20'
                    : isCompleted
                      ? 'bg-primary-green/5 border border-primary-green/15 text-primary-green'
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
                  color: isActive ? 'var(--forest-green)' : '#171515',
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
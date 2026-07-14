import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setPricingTier } from '../../store/features/auth/authSlice';

interface PlanOption {
  id: string;
  amount: string;
  label: string;
}

export default function ChoosePlan() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [searchParams] = useSearchParams();

  // Determine role: check query param first, then Redux, fallback to 'venue'
  const roleQuery = searchParams.get('role');
  const reduxRole = useAppSelector((state) => state.auth?.role);
  const role = (roleQuery === 'supplier' || roleQuery === 'venue') ? roleQuery : (reduxRole === 'supplier' ? 'supplier' : 'venue');

  const plans: PlanOption[] = [
    {
      id: role === 'venue' ? 'venue-monthly-single' : 'supplier-monthly-single',
      amount: '£20',
      label: 'Single User Plan',
    },
    {
      id: role === 'venue' ? 'venue-monthly-multi' : 'supplier-monthly-multi',
      amount: '£30',
      label: 'Multiple Users Plan',
    },
  ];

  // Default to the first plan (Single User)
  const [selectedPlanId, setSelectedPlanId] = useState<string>(plans[0].id);

  // Content based on role (note the spelling "Suppler" in subtitle to match Figma)
  const content = {
    venue: {
      headTitle: "Choose Venue Plan | Veneta",
      subtitle: "Venue plans select the option that fits your team.",
    },
    supplier: {
      headTitle: "Choose Suppler Plan | Veneta",
      subtitle: "Suppler plans select the option that fits your team.",
    },
  }[role];

  const handleBack = () => {
    navigate('/pricing');
  };

  const handleContinue = () => {
    dispatch(setPricingTier(selectedPlanId));
    if (role === 'venue') {
      navigate('/auth/venue');
    } else {
      navigate('/auth/supplier');
    }
  };

  // Framer Motion Animation Variants
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 22,
        staggerChildren: 0.05,
      },
    },
  } as const;

  const childVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 22,
      },
    },
  } as const;

  return (
    <div className="min-h-screen bg-bg-light flex items-center justify-center px-5 py-10 overflow-hidden relative">
      <Helmet>
        <title>{content.headTitle}</title>
      </Helmet>

      <div className="relative w-full max-w-[800px] flex justify-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col w-full p-8 md:p-12 gap-8 rounded-[32px] bg-white shrink-0 shadow-sm border border-border-light animate-fade-in relative z-10"
        >
          {/* Top back arrow navigation */}
          <motion.button
            variants={childVariants}
            onClick={handleBack}
            className="text-sm font-semibold text-gray-400 hover:text-gray-600 transition-colors flex items-center gap-2 self-start font-cormorant cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </motion.button>

          {/* Heading */}
          <motion.div variants={childVariants} className="text-left">
            <h1 className="text-3xl sm:text-4xl font-bold text-[#171515] tracking-tight font-cormorant">
              Choose your plan
            </h1>
            <p className="mt-2 text-[16px] sm:text-[18px] font-normal leading-relaxed text-neutral-gray font-cormorant">
              {content.subtitle}
            </p>
          </motion.div>

          {/* Plan selection grid */}
          <motion.div
            variants={childVariants}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-2"
          >
            {plans.map((plan) => {
              const isSelected = selectedPlanId === plan.id;
              return (
                <motion.div
                  key={plan.id}
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={() => setSelectedPlanId(plan.id)}
                  className={`p-8 rounded-[20px] border-2 cursor-pointer transition-all duration-200 flex flex-col items-start gap-4 flex-1 ${
                    isSelected
                      ? 'border-primary-green bg-[#F6F7F4]'
                      : 'border-border-light bg-white hover:border-gray-300'
                  }`}
                >
                  <span
                    className={`text-3xl font-bold font-cormorant ${
                      isSelected ? 'text-primary-green' : 'text-neutral-dark'
                    }`}
                  >
                    {plan.amount}
                    <span className="text-sm font-normal text-neutral-gray lowercase font-sans ml-1">
                      /mo
                    </span>
                  </span>
                  <span className="text-base font-semibold text-neutral-dark font-sans">
                    {plan.label}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            variants={childVariants}
            className="flex items-center justify-between mt-6 pt-4"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleBack}
              className="px-8 py-3 border border-border-light text-neutral-gray font-semibold rounded-xl hover:bg-gray-50 transition-colors text-base cursor-pointer font-cormorant"
            >
              Back
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              onClick={handleContinue}
              className="px-8 py-3 bg-forest-green hover:bg-forest-green-hover text-white font-semibold rounded-xl transition-colors shadow-sm text-base cursor-pointer font-cormorant animate-fade-in"
            >
              Continue to Registration
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Building2, Store, Check, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { useAppDispatch, useAppSelector } from '../../redux/hook';
import { setRole } from '../../redux/features/auth/authSlice';

export const AccountType: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [searchParams] = useSearchParams();
  const isFromOffer = searchParams.get('from') === 'offer';
  const reduxRole = useAppSelector((state) => state.auth?.role);

  // Set default selection to the saved role in redux, or fallback to 'venue'
  const [selectedRole, setSelectedRole] = useState<'venue' | 'supplier'>(reduxRole || 'venue');

  const handleContinue = () => {
    dispatch(setRole(selectedRole));
    navigate(`/pricing?role=${selectedRole}`);
  };

  const handleBack = () => {
    navigate('/');
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 22,
        staggerChildren: 0.06,
      }
    }
  } as const;

  const childVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 22
      }
    }
  } as const;

  return (
    <div
      className="min-h-screen bg-bg-light flex items-center justify-center p-4 sm:p-6 lg:p-6"
      style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
    >
      <Helmet>
        <title>Account Type | Veneta</title>
      </Helmet>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-4xl bg-white rounded-4xl p-6 sm:p-12 shadow-sm flex flex-col gap-6 border border-border-light"
      >



        {/* Header */}
        <motion.div variants={childVariants} className="flex flex-col gap-3 text-left">
          {isFromOffer && (
            <div className="inline-flex items-center gap-2 self-start rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-[#18A011] border border-emerald-200">
              <Sparkles className="w-3.5 h-3.5" />
              <span>LIMITED LAUNCH OFFER</span>
            </div>
          )}
          <h1 className="text-3xl sm:text-4xl font-bold text-neutral-dark tracking-tight">
            What type of account do you need?
          </h1>
          <p className="text-sm sm:text-base font-normal text-neutral-gray">
            Select whether you are a venue purchasing from suppliers (60 Days Free Subscription), or a supplier selling to venues (60 Days Free Subscription & 3% Commission).
          </p>
        </motion.div>

        {/* Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Venue Card */}
          <motion.div
            variants={childVariants}
            whileHover={{ y: -4, scale: 1.01 }}
            whileTap={{ scale: 0.985 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            onClick={() => setSelectedRole('venue')}
            className={`flex flex-col items-start p-6 border-2 rounded-3xl cursor-pointer transition-colors duration-200 text-left ${selectedRole === 'venue'
              ? 'border-primary-green bg-light-green-bg shadow-sm'
              : 'border-border-light hover:border-gray-300 bg-white'
              }`}
          >
            <motion.div
              animate={{ scale: selectedRole === 'venue' ? 1.06 : 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className={`w-12 h-12 flex items-center justify-center rounded-2xl transition-colors duration-300 ${selectedRole === 'venue' ? 'bg-light-green-icon text-primary-green' : 'bg-gray-100 text-neutral-gray'
                }`}
            >
              <Building2 className="w-6 h-6" />
            </motion.div>

            <h2 className="text-xl font-bold mt-6 text-neutral-dark">Venue</h2>
            <p className="text-sm mt-2 leading-relaxed text-neutral-gray">
              Purchase produce and manage orders from suppliers.
            </p>

            <div className="mt-6 min-h-6">
              {selectedRole === 'venue' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 12 }}
                  className="flex items-center text-sm font-semibold text-primary-green"
                >
                  <Check className="w-4 h-4 mr-1.5 text-primary-green" />
                  Selected
                </motion.div>
              ) : (
                <div className="h-6" />
              )}
            </div>
          </motion.div>

          {/* Supplier Card */}
          <motion.div
            variants={childVariants}
            whileHover={{ y: -4, scale: 1.01 }}
            whileTap={{ scale: 0.985 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            onClick={() => setSelectedRole('supplier')}
            className={`flex flex-col items-start p-6 border-2 rounded-3xl cursor-pointer transition-colors duration-200 text-left ${selectedRole === 'supplier'
              ? 'border-primary-green bg-light-green-bg shadow-sm'
              : 'border-border-light hover:border-gray-300 bg-white'
              }`}
          >
            <motion.div
              animate={{ scale: selectedRole === 'supplier' ? 1.06 : 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className={`w-12 h-12 flex items-center justify-center rounded-2xl transition-colors duration-300 ${selectedRole === 'supplier' ? 'bg-light-green-icon text-primary-green' : 'bg-gray-100 text-neutral-gray'
                }`}
            >
              <Store className="w-6 h-6" />
            </motion.div>

            <h2 className="text-xl font-bold mt-6 text-neutral-dark">Supplier</h2>
            <p className="text-sm mt-2 leading-relaxed text-neutral-gray">
              List products and sell to venues across the platform.
            </p>

            <div className="mt-6 min-h-6">
              {selectedRole === 'supplier' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 12 }}
                  className="flex items-center text-sm font-semibold text-primary-green"
                >
                  <Check className="w-4 h-4 mr-1.5 text-primary-green" />
                  Selected
                </motion.div>
              ) : (
                <div className="h-6" />
              )}
            </div>
          </motion.div>

        </div>

        {/* Bottom Actions */}
        <motion.div variants={childVariants} className="flex items-center justify-between mt-4 pt-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleBack}
            className="px-6 py-2.5 border border-border-light text-neutral-gray font-semibold rounded-xl hover:bg-gray-50 transition-colors text-[18px] cursor-pointer"
          >
            Back
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            onClick={handleContinue}
            className="px-6 py-2.5 bg-forest-green hover:bg-forest-green-hover text-white font-semibold rounded-xl transition-colors shadow-sm text-[18px] cursor-pointer"
          >
            Continue
          </motion.button>
        </motion.div>

      </motion.div>
    </div>
  );
};

export default AccountType;

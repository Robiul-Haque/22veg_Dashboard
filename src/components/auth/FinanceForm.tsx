import React from 'react';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';
import type { UseFormRegister, FieldErrors, FieldValues } from 'react-hook-form';

interface FinanceFormProps {
  register: UseFormRegister<FieldValues>;
  errors: FieldErrors<FieldValues>;
}

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

const fieldVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.2 + i * 0.06,
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

const inputClass =
  'block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2.5 text-sm shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-1 focus:ring-[#16A34A] transition-all duration-200 placeholder:text-gray-400 placeholder:italic hover:border-gray-300';

const labelClass = 'block text-sm font-semibold text-neutral-dark mb-1.5';

const errorClass = 'mt-1 text-xs text-red-600';

export const FinanceForm: React.FC<FinanceFormProps> = ({ register, errors }) => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="bg-[#F8F9FA] p-4 md:p-8 rounded-xl border border-[#F2F2F2]"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0 text-left">
        {/* ===== Accountant Section ===== */}
        <motion.div
          custom={0}
          variants={sectionVariants}
          className="space-y-5"
        >
          <h3 className="text-[20px] font-semibold text-[#171515] mb-2">
            Accountant
          </h3>

          {/* Full Name */}
          <motion.div custom={0} variants={fieldVariants}>
            <label htmlFor="accountantName" className={labelClass}>
              Full Name
            </label>
            <input
              id="accountantName"
              type="text"
              placeholder="type your account name"
              {...register('accountantName')}
              className={inputClass}
            />
            {errors.accountantName && (
              <p className={errorClass}>
                {errors.accountantName.message as string}
              </p>
            )}
          </motion.div>

          {/* Email address */}
          <motion.div custom={1} variants={fieldVariants}>
            <label htmlFor="accountantEmail" className={labelClass}>
              Email address
            </label>
            <input
              id="accountantEmail"
              type="email"
              placeholder="Example @ gmail.com"
              {...register('accountantEmail')}
              className={inputClass}
            />
            {errors.accountantEmail && (
              <p className={errorClass}>
                {errors.accountantEmail.message as string}
              </p>
            )}
          </motion.div>

          {/* Phone Number */}
          <motion.div custom={2} variants={fieldVariants}>
            <label htmlFor="accountantPhone" className={labelClass}>
              Phone Number
            </label>
            <input
              id="accountantPhone"
              type="text"
              placeholder="+44 7700 900000"
              {...register('accountantPhone')}
              className={inputClass}
            />
            {errors.accountantPhone && (
              <p className={errorClass}>
                {errors.accountantPhone.message as string}
              </p>
            )}
          </motion.div>
        </motion.div>

        {/* ===== Company Director Section ===== */}
        <motion.div
          custom={1}
          variants={sectionVariants}
          className="space-y-5 mt-8 md:mt-0"
        >
          <h3 className="text-[20px] font-semibold text-[#171515] mb-2">
            Company Director
          </h3>

          {/* Full Name */}
          <motion.div custom={3} variants={fieldVariants}>
            <label htmlFor="directorName" className={labelClass}>
              Full Name
            </label>
            <input
              id="directorName"
              type="text"
              placeholder="type your account name"
              {...register('directorName')}
              className={inputClass}
            />
            {errors.directorName && (
              <p className={errorClass}>
                {errors.directorName.message as string}
              </p>
            )}
          </motion.div>

          {/* Email address */}
          <motion.div custom={4} variants={fieldVariants}>
            <label htmlFor="directorEmail" className={labelClass}>
              Email address
            </label>
            <input
              id="directorEmail"
              type="email"
              placeholder="Example @ gmail.com"
              {...register('directorEmail')}
              className={inputClass}
            />
            {errors.directorEmail && (
              <p className={errorClass}>
                {errors.directorEmail.message as string}
              </p>
            )}
          </motion.div>

          {/* Phone Number */}
          <motion.div custom={5} variants={fieldVariants}>
            <label htmlFor="directorPhone" className={labelClass}>
              Phone Number
            </label>
            <input
              id="directorPhone"
              type="text"
              placeholder="+44 7700 900000"
              {...register('directorPhone')}
              className={inputClass}
            />
            {errors.directorPhone && (
              <p className={errorClass}>
                {errors.directorPhone.message as string}
              </p>
            )}
          </motion.div>

          {/* Director Info Text */}
          <p className="text-[13px] text-gray-500 font-normal leading-relaxed mt-2">
            Director information may be required for account verification and financial approval processes.
          </p>
        </motion.div>
      </div>

      {/* Info Alert Box */}
      <div className="flex items-center gap-3 bg-[#ECFDF5] border border-[#D1FAE5] rounded-xl p-4 mt-6 text-left shadow-sm">
        <Info className="w-5 h-5 text-[#059669] shrink-0" />
        <p className="text-sm font-medium text-[#047857]">
          This user will become the Primary Account Owner and will have full access to the account.
        </p>
      </div>
    </motion.div>
  );
};

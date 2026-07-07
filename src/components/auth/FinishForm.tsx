import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export const FinishForm: React.FC = () => {
  return (
    <div className="bg-[#F8F9FA] p-6 md:p-12 rounded-xl border border-[#F2F2F2] flex flex-col items-center justify-center text-center space-y-6">
      {/* Checkmark Animation */}
      <motion.div
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ 
          type: "spring", 
          stiffness: 260, 
          damping: 20,
          delay: 0.1 
        }}
        className="w-20 h-20 bg-[#16A34A]/10 text-[#16A34A] rounded-full flex items-center justify-center border border-[#16A34A]/20 shadow-sm"
      >
        <CheckCircle2 className="w-12 h-12 stroke-[1.5]" />
      </motion.div>

      {/* Title & Subtitle */}
      <div className="max-w-md space-y-2">
        <h3 className="text-[24px] font-semibold text-[#171515]">
          You're all set!
        </h3>
        <p className="text-[15px] text-[#515151] leading-relaxed">
          We're verifying your business account details. You can now complete the setup and start exploring the marketplace.
        </p>
      </div>

      {/* Information Box */}
      <div className="bg-white border border-[#E2E8F0] p-4 rounded-lg text-left max-w-md w-full space-y-2">
        <h4 className="text-[14px] font-semibold text-neutral-dark">
          What happens next?
        </h4>
        <ul className="text-xs text-neutral-gray list-disc list-inside space-y-1">
          <li>Our operations team will review your registration within 24 hours.</li>
          <li>You will receive an email confirmation once approved.</li>
          <li>Once approved, you can start placing orders immediately.</li>
        </ul>
      </div>
    </div>
  );
};

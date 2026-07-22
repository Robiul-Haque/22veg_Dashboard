"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Eye, EyeOff } from "lucide-react";

interface ConfirmPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function ConfirmPasswordModal({ isOpen, onClose, onConfirm }: ConfirmPasswordModalProps) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleConfirm = () => {
    if (!password.trim()) {
      setError("Please enter your password.");
      return;
    }
    onConfirm();
  };

  const handleClose = () => {
    setPassword("");
    setShowPassword(false);
    setError("");
    onClose();
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter") {
      handleConfirm();
    }
    if (event.key === "Escape") {
      handleClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/35 p-4 backdrop-blur-[2px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-password-title"
            className="w-full max-w-95 rounded-xl bg-white p-6 shadow-xl"
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            {/* Lock Icon */}
            {/* <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-[#F6F7F4]">
              <Lock className="size-5 text-forest-green" strokeWidth={1.7} />
            </div> */}

            {/* Title */}
            <h2
              id="confirm-password-title"
              className="text-center font-cormorant text-lg font-semibold text-[#0A0A0A]"
            >
              Confirm changes
            </h2>

            {/* Description */}
            <p className="mt-1 text-center font-cormorant text-sm leading-5 text-[#64748B]">
              Please enter your password to save the updated prices.
            </p>

            {/* Password Input */}
            <div className="mt-5">
              <label
                htmlFor="confirm-password"
                className="mb-1.5 block font-cormorant text-sm font-medium text-[#363B54]"
              >
                Enter your password
              </label>

              <div className="relative">
                <input
                  id="confirm-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError("");
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="••••••••"
                  autoFocus
                  className={`h-10 w-full rounded-md border bg-white pl-3 pr-10 font-cormorant text-sm text-[#363B54] outline-none transition placeholder:text-[#A1A1AA] ${error
                      ? "border-red-400 focus:border-red-500"
                      : "border-[#E5E7EB] focus:border-forest-green"
                    }`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#363B54] transition"
                >
                  {showPassword ? (
                    <EyeOff size={16} strokeWidth={1.7} />
                  ) : (
                    <Eye size={16} strokeWidth={1.7} />
                  )}
                </button>
              </div>

              {error && (
                <p className="mt-1.5 flex items-center gap-1 font-cormorant text-xs leading-4 text-red-500">
                  <AlertCircle size={12} strokeWidth={1.8} />
                  {error}
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={handleClose}
                className="h-10 rounded-md border border-[#E5E7EB] bg-white px-5 font-cormorant text-sm text-[#363B54] transition hover:bg-[#F8FAFC]"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleConfirm}
                className="h-10 rounded-md bg-forest-green px-5 font-cormorant text-sm font-medium text-white shadow-sm transition hover:opacity-90 active:scale-[0.98]"
              >
                Confirm
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
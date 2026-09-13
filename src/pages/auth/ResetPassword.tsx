import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Eye, EyeOff, Loader2, AlertCircle, CheckCircle2, ArrowRight, ShieldCheck, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { resetPasswordSchema, type ResetPasswordFormData } from "../../redux/features/auth/authSchemas";
import { useResetPasswordMutation } from "../../redux/api/authApi";
import { toast } from "sonner";

export default function ResetPassword() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [resetError, setResetError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const queryToken = searchParams.get("token") || "";
  const queryEmail = searchParams.get("email") || "";

  const [resetPasswordMutation, { isLoading }] = useResetPasswordMutation();

  const form = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      token: queryToken,
      password: "",
      confirmPassword: "",
    },
    mode: "onTouched",
  });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = form;

  useEffect(() => {
    if (queryToken) {
      setValue("token", queryToken);
    }
  }, [queryToken, setValue]);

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

  const onSubmit = async (data: ResetPasswordFormData) => {
    try {
      setResetError(null);
      await resetPasswordMutation({
        token: data.token.trim(),
        password: data.password,
        confirmPassword: data.confirmPassword,
      }).unwrap();

      setIsSuccess(true);
      toast.success("Password reset successful!", {
        description: "You can now log in with your new password.",
        duration: 4000,
      });
    } catch (err: any) {
      const errorMsg =
        err?.data?.message ||
        err?.message ||
        "Invalid or expired verification code (OTP). Please request a new one.";
      setResetError(errorMsg);
      toast.error("Reset Failed", {
        description: errorMsg,
        duration: 4000,
      });
    }
  };

  return (
    <div className="min-h-screen bg-bg-light flex items-center justify-center px-5 py-10 overflow-hidden relative">
      <Helmet>
        <title>Reset Password | Veneta</title>
      </Helmet>

      <div className="relative w-full max-w-140 flex justify-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center w-full p-6 sm:p-12 gap-8 rounded-4xl bg-white shrink-0 shadow-sm border border-border-light animate-fade-in relative z-10"
        >
          {/* Logo */}
          <motion.div variants={childVariants} className="flex justify-center">
            <Link to="/login">
              <img
                src="/Icon/Logo.png"
                alt="Logo"
                className="w-44 h-auto object-contain cursor-pointer"
              />
            </Link>
          </motion.div>

          {/* Heading */}
          <motion.div variants={childVariants} className="text-center my-1">
            <h1 className="text-3xl sm:text-4xl font-bold text-neutral-dark tracking-tight font-cormorant">
              {isSuccess ? "Password Updated" : "Reset Your Password"}
            </h1>

            <p className="mt-3 text-[16px] sm:text-[18px] font-normal leading-relaxed text-neutral-gray px-1 sm:px-4 font-cormorant">
              {isSuccess
                ? "Your password has been changed successfully. You can now log in to your account."
                : queryEmail
                ? `Enter the 6-digit code sent to ${queryEmail} (valid for 10 minutes) and create your new password.`
                : "Enter the 6-digit verification code from your email (valid for 10 minutes) and set a new password."}
            </p>
          </motion.div>

          {/* Error Alert */}
          {resetError && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-sans"
            >
              <AlertCircle className="w-5 h-5 shrink-0 text-red-500" />
              <span>{resetError}</span>
            </motion.div>
          )}

          {/* Form when not yet succeeded */}
          {!isSuccess && (
            <motion.form
              variants={childVariants}
              onSubmit={handleSubmit(onSubmit)}
              className="w-full space-y-5"
            >
              {/* 6-Digit OTP / Verification Code */}
              <div className="w-full text-left font-cormorant">
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="token"
                    className="block text-sm font-semibold text-neutral-dark font-cormorant"
                  >
                    6-Digit Verification Code (OTP)
                  </label>
                  {queryToken && (
                    <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1 font-sans">
                      <ShieldCheck size={14} /> Auto-filled from link
                    </span>
                  )}
                </div>

                <motion.input
                  whileFocus={{ scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  id="token"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  autoComplete="one-time-code"
                  placeholder="e.g. 158277"
                  maxLength={6}
                  {...register("token", {
                    onChange: (e) => {
                      const numericOnly = e.target.value.replace(/\D/g, "").slice(0, 6);
                      setValue("token", numericOnly, { shouldValidate: true });
                    },
                  })}
                  onKeyDown={(e) => {
                    if (
                      e.key === "Backspace" ||
                      e.key === "Delete" ||
                      e.key === "Tab" ||
                      e.key === "ArrowLeft" ||
                      e.key === "ArrowRight" ||
                      (e.ctrlKey || e.metaKey)
                    ) {
                      return;
                    }
                    if (!/^\d$/.test(e.key)) {
                      e.preventDefault();
                    }
                  }}
                  className={`h-14 w-full rounded-lg border bg-white px-4 text-base tracking-widest outline-none transition-colors duration-200 font-sans font-semibold placeholder:tracking-normal placeholder:font-normal placeholder:text-[#9CA3AF] ${
                    errors.token
                      ? "border-red-400 focus:border-red-500"
                      : "border-border-light focus:border-primary-green"
                  }`}
                />

                <div className="flex items-center justify-between mt-1.5 text-xs text-neutral-gray font-sans">
                  <span className="flex items-center gap-1 text-emerald-800 font-medium">
                    <Clock size={12} className="text-emerald-700 shrink-0" />
                    Code remains valid for 10 minutes
                  </span>
                  <span className="text-neutral-gray font-medium">
                    {(watch("token") || "").length}/6 digits
                  </span>
                </div>

                {errors.token && (
                  <p className="mt-1.5 text-xs text-red-500 font-sans">
                    {errors.token.message}
                  </p>
                )}
              </div>

              {/* New Password */}
              <div className="w-full text-left font-cormorant">
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-neutral-dark font-cormorant"
                >
                  New Password
                </label>

                <div className="relative">
                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="At least 6 characters"
                    minLength={6}
                    {...register("password")}
                    className={`h-14 w-full rounded-lg border bg-white px-4 pr-12 text-base outline-none transition-colors duration-200 font-sans placeholder:text-[#9CA3AF] ${
                      errors.password
                        ? "border-red-400 focus:border-red-500"
                        : "border-border-light focus:border-primary-green"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-gray hover:text-neutral-dark cursor-pointer font-sans"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {errors.password && (
                  <p className="mt-1.5 text-xs text-red-500 font-sans">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div className="w-full text-left font-cormorant">
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-sm font-semibold text-neutral-dark font-cormorant"
                >
                  Confirm New Password
                </label>

                <div className="relative">
                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Repeat new password (min. 6 characters)"
                    minLength={6}
                    {...register("confirmPassword")}
                    className={`h-14 w-full rounded-lg border bg-white px-4 pr-12 text-base outline-none transition-colors duration-200 font-sans placeholder:text-[#9CA3AF] ${
                      errors.confirmPassword
                        ? "border-red-400 focus:border-red-500"
                        : "border-border-light focus:border-primary-green"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-gray hover:text-neutral-dark cursor-pointer font-sans"
                    tabIndex={-1}
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {errors.confirmPassword && (
                  <p className="mt-1.5 text-xs text-red-500 font-sans">
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                type="submit"
                disabled={isLoading}
                className="h-14 w-full rounded-xl bg-forest-green hover:bg-forest-green-hover font-semibold text-white text-lg transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-8 mb-2 cursor-pointer shadow-sm font-sans"
              >
                {isLoading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Updating Password...
                  </>
                ) : (
                  "Update Password"
                )}
              </motion.button>
            </motion.form>
          )}

          {/* Success Screen */}
          {isSuccess && (
            <motion.div
              variants={childVariants}
              className="w-full flex flex-col items-center space-y-5"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-forest-green">
                <CheckCircle2 size={32} className="text-forest-green" />
              </div>

              <p className="text-base text-neutral-gray text-center max-w-sm font-sans">
                Your password has been successfully reset. You can now sign in with your new credentials.
              </p>

              <button
                type="button"
                onClick={() => navigate("/login")}
                className="h-14 w-full rounded-xl bg-forest-green hover:bg-forest-green-hover font-semibold text-white text-lg transition-colors duration-200 flex items-center justify-center gap-2 shadow-sm font-sans cursor-pointer mt-4"
              >
                Proceed to Sign In
                <ArrowRight size={18} />
              </button>
            </motion.div>
          )}

          {/* Back to Login Footer */}
          {!isSuccess && (
            <motion.p
              variants={childVariants}
              className="text-center text-base text-neutral-gray font-cormorant flex items-center justify-center gap-1"
            >
              Didn't receive a code?{" "}
              <Link
                to="/forgot-password"
                className="font-semibold text-primary-green hover:text-primary-green-hover hover:underline transition-all duration-200 font-cormorant"
              >
                Request Again
              </Link>
            </motion.p>
          )}
        </motion.div>
      </div>
    </div>
  );
}

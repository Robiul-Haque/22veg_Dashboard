import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Loader2, AlertCircle, Mail, ArrowLeft, CheckCircle2, KeyRound } from "lucide-react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { forgotPasswordSchema, type ForgotPasswordFormData } from "../../redux/features/auth/authSchemas";
import { useForgotPasswordMutation } from "../../redux/api/authApi";
import { toast } from "sonner";

export default function ForgotPassword() {
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const roleQuery = searchParams.get("role");
  const loginLink = `/login${roleQuery ? `?role=${roleQuery}` : ""}`;

  const [forgotPasswordMutation, { isLoading }] = useForgotPasswordMutation();

  const form = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
    mode: "onTouched",
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = form;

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

  const startCooldown = () => {
    setResendCooldown(60);
    const interval = setInterval(() => {
      setResendCooldown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const onSubmit = async (data: ForgotPasswordFormData) => {
    try {
      setErrorMessage(null);
      const res = await forgotPasswordMutation({ email: data.email }).unwrap();
      setSubmittedEmail(data.email);
      startCooldown();
      toast.success("Verification Code Sent!", {
        description: res.message || "A 6-digit OTP code has been dispatched to your email.",
        duration: 4000,
      });
    } catch (err: any) {
      const errorMsg =
        err?.data?.message ||
        err?.message ||
        "No account found with this email address. Please verify your email and try again.";
      setErrorMessage(errorMsg);
      toast.error("Account Verification Failed", {
        description: errorMsg,
        duration: 4000,
      });
    }
  };

  const handleResend = async () => {
    if (!submittedEmail || resendCooldown > 0 || isLoading) return;
    try {
      setErrorMessage(null);
      await forgotPasswordMutation({ email: submittedEmail }).unwrap();
      startCooldown();
      toast.success("Code Resent!", {
        description: "A new 6-digit verification code has been sent.",
        duration: 4000,
      });
    } catch (err: any) {
      const errorMsg =
        err?.data?.message ||
        err?.message ||
        "Failed to resend code. Please try again.";
      setErrorMessage(errorMsg);
      toast.error("Resend Failed", {
        description: errorMsg,
        duration: 4000,
      });
    }
  };

  return (
    <div className="min-h-screen bg-bg-light flex items-center justify-center px-5 py-10 overflow-hidden relative">
      <Helmet>
        <title>Forgot Password | Veneta</title>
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
            <Link to={loginLink}>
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
              {submittedEmail ? "Verification Code Sent" : "Forgot Password?"}
            </h1>

            <p className="mt-3 text-[16px] sm:text-[18px] font-normal leading-relaxed text-neutral-gray px-1 sm:px-4 font-cormorant">
              {submittedEmail
                ? `We've verified your account and sent a 6-digit verification code (OTP) to ${submittedEmail}.`
                : "Enter your registered email address. We will verify your account and send a 6-digit OTP code to reset your password."}
            </p>
          </motion.div>

          {/* Error Alert */}
          {errorMessage && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-sans"
            >
              <AlertCircle className="w-5 h-5 shrink-0 text-red-500" />
              <span>{errorMessage}</span>
            </motion.div>
          )}

          {/* Form or Confirmation View */}
          {!submittedEmail ? (
            <motion.form
              variants={childVariants}
              onSubmit={handleSubmit(onSubmit)}
              className="w-full space-y-5"
            >
              {/* Email Address */}
              <div className="w-full text-left font-cormorant">
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-neutral-dark font-cormorant"
                >
                  Email Address
                </label>

                <motion.input
                  whileFocus={{ scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  id="email"
                  type="email"
                  placeholder="your.name@company.co.uk"
                  {...register("email")}
                  className={`h-14 w-full rounded-lg border bg-white px-4 text-base outline-none transition-colors duration-200 font-sans placeholder:italic placeholder:text-[#9CA3AF] ${
                    errors.email
                      ? "border-red-400 focus:border-red-500"
                      : "border-border-light focus:border-primary-green"
                  }`}
                />

                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-500 font-sans">
                    {errors.email.message}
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
                    Verifying Email...
                  </>
                ) : (
                  <>
                    <Mail size={18} />
                    Send Verification Code (OTP)
                  </>
                )}
              </motion.button>
            </motion.form>
          ) : (
            <motion.div
              variants={childVariants}
              className="w-full flex flex-col items-center space-y-5"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-forest-green mb-1">
                <CheckCircle2 size={32} className="text-forest-green" />
              </div>

              <div className="p-4 rounded-xl bg-bg-light border border-border-light text-center w-full">
                <p className="text-xs uppercase tracking-wider text-neutral-gray font-semibold font-sans mb-1">
                  Recipient
                </p>
                <p className="text-base font-bold text-neutral-dark font-sans">
                  {submittedEmail}
                </p>
                <p className="text-xs text-neutral-gray mt-1 font-sans">
                  Code expires in 60 minutes
                </p>
              </div>

              {/* Action: Go to Reset page to enter OTP */}
              <button
                type="button"
                onClick={() => navigate(`/reset-password?email=${encodeURIComponent(submittedEmail)}`)}
                className="h-14 w-full rounded-xl bg-forest-green hover:bg-forest-green-hover font-semibold text-white text-lg transition-colors duration-200 flex items-center justify-center gap-2 shadow-sm font-sans cursor-pointer"
              >
                <KeyRound size={18} />
                Enter 6-Digit OTP & Reset
              </button>

              {/* Resend button */}
              <button
                type="button"
                onClick={handleResend}
                disabled={resendCooldown > 0 || isLoading}
                className="h-12 px-6 rounded-xl border border-border-light hover:border-primary-green bg-white font-semibold text-neutral-dark hover:text-primary-green transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer font-sans text-sm"
              >
                {isLoading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Resending...
                  </>
                ) : resendCooldown > 0 ? (
                  `Resend code in ${resendCooldown}s`
                ) : (
                  "Resend Verification Code"
                )}
              </button>

              <div className="pt-2">
                <Link
                  to={loginLink}
                  className="text-sm font-semibold text-neutral-gray hover:text-neutral-dark transition-colors flex items-center justify-center gap-1.5 font-sans"
                >
                  <ArrowLeft size={16} />
                  Return to Sign In
                </Link>
              </div>
            </motion.div>
          )}

          {/* Footer Back Link */}
          {!submittedEmail && (
            <motion.p
              variants={childVariants}
              className="text-center text-base text-neutral-gray font-cormorant flex items-center justify-center gap-1.5"
            >
              Remember your password?{" "}
              <Link
                to={loginLink}
                className="font-semibold text-primary-green hover:text-primary-green-hover hover:underline transition-all duration-200 font-cormorant inline-flex items-center gap-1"
              >
                Sign In
              </Link>
            </motion.p>
          )}
        </motion.div>
      </div>
    </div>
  );
}

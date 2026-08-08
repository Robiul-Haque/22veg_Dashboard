import { Eye, EyeOff, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Helmet } from "react-helmet-async";
import { loginSchema, type LoginFormData } from "../../store/features/auth/authSchemas";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { setLoginData, clearAuthData } from "../../store/features/auth/authSlice";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [searchParams] = useSearchParams();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  // Determine role: check query param first, then Redux state, default to 'venue'
  const roleQuery = searchParams.get('role');
  const reduxRole = useAppSelector((state) => state.auth?.role);
  const role = (roleQuery === 'supplier' || roleQuery === 'venue') ? roleQuery : (reduxRole === 'supplier' ? 'supplier' : 'venue');

  useEffect(() => {
    // Clear onboarding form state from Redux once safely on the login page
    dispatch(clearAuthData());
  }, [dispatch]);

  // Dynamic content configuration based on role to match both Figma mockups
  const content = {
    venue: {
      headTitle: "Sign In to my Account | Veneta",
      title: "Sign In to my Account",
      description: "Start ordering fresh produce from top suppliers across London",
      buttonText: "Log In",
      submittingText: "Logging in…",
    },
    supplier: {
      headTitle: "Join as a Supplier | Veneta",
      title: "Join as a Supplier",
      description: "Create your account to start ordering fresh produce from top suppliers across London.",
      buttonText: "Sign In",
      submittingText: "Signing in…",
    }
  }[role];

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      name: "",
      password: "",
    },
    mode: "onTouched",
  });

  const { register, handleSubmit, formState: { errors, isSubmitting } } = form;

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

  const onSubmit = async (data: LoginFormData) => {
    dispatch(setLoginData({ name: data.name }));
    console.log("Login submitted:", { name: data.name, role });
    navigate("/account-type");
  };

  return (
    <div className="min-h-screen bg-bg-light flex items-center justify-center px-5 py-10 overflow-hidden relative">
      <Helmet>
        <title>{content.headTitle}</title>
      </Helmet>

      <div className="relative w-full max-w-[560px] flex justify-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center w-full p-6 sm:p-12 gap-10 rounded-[32px] bg-white shrink-0 shadow-sm border border-border-light animate-fade-in relative z-10"
          style={{ fontFamily: '"SF Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}
        >
          {/* Logo */}
          <motion.div variants={childVariants} className="flex justify-center">
            <img
              src="/Icon/Logo.png"
              alt="Logo"
              className="w-[176px] h-auto object-contain"
            />
          </motion.div>

          {/* Heading */}
          <motion.div variants={childVariants} className="text-center my-1">
            <h1 className="text-3xl sm:text-4xl font-bold text-neutral-dark tracking-tight">
              {content.title}
            </h1>

            <p className="mt-4 text-[16px] sm:text-[18px] font-normal leading-relaxed text-neutral-gray px-1 sm:px-4 font-sans">
              {content.description}
            </p>
          </motion.div>

          {/* Form */}
          <motion.form
            variants={childVariants}
            onSubmit={handleSubmit(onSubmit)}
            className="w-full mt-2 space-y-6"
          >
            {/* Full Name / Company Name */}
            <div className="w-full text-left font-cormorant">
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-neutral-dark font-cormorant"
              >
                Full Name
              </label>

              <motion.input
                whileFocus={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                id="name"
                type="text"
                placeholder="type your company name"
                {...register("name")}
                className={`h-14 w-full rounded-lg border bg-[#FFF] px-4 text-base outline-none transition-colors duration-200 font-cormorant placeholder:italic placeholder:text-[#9CA3AF] ${errors.name
                  ? "border-red-400 focus:border-red-500"
                  : "border-border-light focus:border-primary-green"
                  }`}
              />

              {errors.name && (
                <p className="mt-1.5 text-xs text-red-500 font-cormorant">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="w-full text-left font-cormorant">
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-neutral-dark font-cormorant"
              >
                Password
              </label>

              <div className="relative">
                <motion.input
                  whileFocus={{ scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="************"
                  {...register("password")}
                  className={`h-14 w-full rounded-lg border bg-[#FFF] px-4 pr-12 text-base outline-none transition-colors duration-200 font-cormorant placeholder:text-[#9CA3AF] ${errors.password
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
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>

              {errors.password && (
                <p className="mt-1.5 text-xs text-red-500 font-cormorant">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Login/Sign-In Button */}
            <motion.button
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              type="submit"
              disabled={isSubmitting}
              className="h-14 w-full rounded-xl bg-forest-green hover:bg-forest-green-hover font-semibold text-white text-lg transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-8 mb-2 cursor-pointer shadow-sm font-sans"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  {content.submittingText}
                </>
              ) : (
                content.buttonText
              )}
            </motion.button>
          </motion.form>

          {/* Footer */}
          <motion.p
            variants={childVariants}
            className="text-center text-base text-neutral-gray font-cormorant"
          >
            Don't have account!{" "}
            <Link
              to="/account-type"
              className="font-semibold text-primary-green hover:text-primary-green-hover hover:underline transition-all duration-200 font-cormorant"
            >
              Sign Up
            </Link>
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}
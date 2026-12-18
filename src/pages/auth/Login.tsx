import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Eye, EyeOff, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { loginSchema, type LoginFormData } from "../../redux/features/auth/authSchemas";
import { useAppDispatch, useAppSelector } from "../../redux/hook";
import { setCredentials, clearAuthData } from "../../redux/features/auth/authSlice";
import { useLoginMutation } from "../../redux/api/authApi";
import { toast } from "sonner";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [searchParams] = useSearchParams();

  // RTK Query Mutation Hook
  const [loginMutation, { isLoading: isApiLoading }] = useLoginMutation();

  // Role detection: query param > redux role > fallback to 'venue'
  const roleQuery = searchParams.get('role');
  const emailQuery = searchParams.get('email') || '';
  const isRegistered = searchParams.get('registered') === 'true';
  const reduxRole = useAppSelector((state) => state.auth?.role);
  const role = (roleQuery === 'supplier' || roleQuery === 'venue') ? roleQuery : (reduxRole === 'supplier' ? 'supplier' : 'venue');

  const content = {
    venue: {
      headTitle: "Sign In to my Account | Veneta",
      title: "Sign In to my Account",
      description: "Start ordering fresh produce from top suppliers across London",
      buttonText: "Log In",
      submittingText: "Logging in...",
    },
    supplier: {
      headTitle: "Join as a Supplier | Veneta",
      title: "Sign In as Supplier",
      description: "Access your dashboard to manage orders, inventory, and venue clients across London.",
      buttonText: "Sign In",
      submittingText: "Signing in...",
    }
  }[role];

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: emailQuery,
      password: "",
    },
    mode: "onTouched",
  });

  useEffect(() => {
    if (emailQuery) {
      form.setValue('email', emailQuery);
    }
  }, [emailQuery, form]);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = form;

  const isLoading = isSubmitting || isApiLoading;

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
    setLoginError(null);
    try {
      
      const res = await loginMutation({
        email: data.email.trim(),
        password: data.password.trim(),
      }).unwrap();

      if (res.data) {
        dispatch(clearAuthData());
        dispatch(
          setCredentials({
            user: res.data.user,
            accessToken: res.data.accessToken,
          })
        );

        const userName = res.data.user.fullName || (res.data.user.role === 'SUPPLIER' ? 'Supplier' : 'Venue Partner');
        const roleLabel = res.data.user.role === 'SUPPLIER' ? 'Supplier Dashboard' : 'Venue Dashboard';

        toast.success(`Welcome back, ${userName}!`, {
          description: `Successfully signed in. Opening ${roleLabel}...`,
          duration: 3500,
        });

        if (res.data.user.role === 'SUPPLIER') {
          navigate('/dashboard/supplier');
        } else {
          navigate('/dashboard/venue');
        }
      }
    } catch (err: any) {
      const cleanMessage =
        err?.data?.message ||
        err?.message ||
        (Array.isArray(err?.data?.errors) && err.data.errors[0]?.message) ||
        'Invalid email or password. Please try again.';
      setLoginError(typeof cleanMessage === 'string' ? cleanMessage : 'Invalid email or password. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-bg-light flex items-center justify-center px-5 py-10 overflow-hidden relative">
      <Helmet>
        <title>{content.headTitle}</title>
        <meta name="description" content="Sign in to your 22Veg account to manage orders, live produce catalog pricing, and delivery invoices." />
        <link rel="canonical" href="https://22veg.co.uk/login" />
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
            <img
              src="/Icon/Logo.png"
              alt="Logo"
              className="w-44 h-auto object-contain"
            />
          </motion.div>

          {/* Heading */}
          <motion.div variants={childVariants} className="text-center my-1">
            <h1 className="text-3xl sm:text-4xl font-bold text-neutral-dark tracking-tight font-cormorant">
              {content.title}
            </h1>

            <p className="mt-3 text-[16px] sm:text-[18px] font-normal leading-relaxed text-neutral-gray px-1 sm:px-4 font-cormorant">
              {content.description}
            </p>
          </motion.div>

          {/* Registration Success Banner */}
          {isRegistered && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full flex items-center gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-sans"
            >
              <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />
              <span>Registration successful! Please enter your password to sign in.</span>
            </motion.div>
          )}

          {/* Inline Login Error Banner */}
          {loginError && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-600 flex items-center gap-2.5 text-xs sm:text-sm font-semibold font-sans"
            >
              <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
              <span>{loginError}</span>
            </motion.div>
          )}

          {/* Form */}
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
                autoComplete="email"
                placeholder="e.g. name@company.co.uk"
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

            {/* Password */}
            <div className="w-full text-left font-cormorant">
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-neutral-dark font-cormorant"
                >
                  Password
                </label>
                <Link
                  to={`/forgot-password${roleQuery ? `?role=${roleQuery}` : ''}`}
                  className="text-sm font-semibold text-primary-green hover:text-primary-green-hover hover:underline transition-colors duration-200 font-cormorant cursor-pointer"
                >
                  Forgot Password?
                </Link>
              </div>

              <div className="relative">
                <motion.input
                  whileFocus={{ scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="••••••••••••"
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
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>

              {errors.password && (
                <p className="mt-1.5 text-xs text-red-500 font-sans">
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
              disabled={isLoading}
              className="h-14 w-full rounded-xl bg-forest-green hover:bg-forest-green-hover font-semibold text-white text-lg transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-8 mb-2 cursor-pointer shadow-sm font-sans"
            >
              {isLoading ? (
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
            Don't have an account?{" "}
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
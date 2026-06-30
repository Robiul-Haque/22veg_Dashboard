import { Eye, EyeOff, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Helmet } from "react-helmet-async";
import { loginSchema, type LoginFormData } from "../../store/features/auth/authSchemas";
import { useAppDispatch } from "../../store/hooks";
import { setLoginData } from "../../store/features/auth/authSlice";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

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
    console.log("Login submitted:", { name: data.name });
    navigate("/account-type");
  };

  return (
    <div className="min-h-screen bg-bg-light flex items-center justify-center px-5">
      <Helmet>
        <title>Sign In | Veneta</title>
      </Helmet>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center w-full max-w-152.25 p-10 gap-8 rounded-3xl bg-white shrink-0 shadow-sm border border-border-light"
        style={{ fontFamily: '"SF Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}
      >
        {/* Logo */}
        <motion.div variants={childVariants} className="flex justify-center">
          <img
            src="/public/icon/Logo.png"
            alt="Logo"
            className="w-44 h-17px object-contain"
          />
        </motion.div>

        {/* Heading */}
        <motion.div variants={childVariants} className="text-center my-5">
          <h1 className="text-3xl font-bold text-neutral-dark">
            Sign In to my Account
          </h1>

          <p className="mt-3 text-[16px] font-normal leading-6 text-neutral-gray">
            Start ordering fresh produce from top suppliers across London
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          variants={childVariants}
          onSubmit={handleSubmit(onSubmit)}
          className="w-full mt-1 space-y-6"
        >
          {/* Full Name */}
          <div className="w-full">
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-gray-700"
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
              className={`h-12 w-full rounded-lg border bg-[#FFF] px-4 text-sm outline-none transition-colors duration-200 ${errors.name
                ? "border-red-400 focus:border-red-500"
                : "border-border-light focus:border-primary-green"
                }`}
            />

            {errors.name && (
              <p className="mt-1.5 text-xs text-red-500">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="w-full">
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Password
            </label>

            <div className="relative">
              <motion.input
                whileFocus={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="********"
                {...register("password")}
                className={`h-12 w-full rounded-lg border bg-[#FFF] px-4 pr-12 text-sm outline-none transition-colors duration-200 ${errors.password
                  ? "border-red-400 focus:border-red-500"
                  : "border-border-light focus:border-primary-green"
                  }`}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-gray hover:text-neutral-dark cursor-pointer"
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
              <p className="mt-1.5 text-xs text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Login Button */}
          <motion.button
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            type="submit"
            disabled={isSubmitting}
            className="h-12 w-full rounded-xl bg-primary-green hover:bg-primary-green-hover font-semibold text-white transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 my-8 cursor-pointer shadow-sm"
            style={{ fontFamily: '"SF Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}
          >
            {isSubmitting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Signing in…
              </>
            ) : (
              "Log In"
            )}
          </motion.button>
        </motion.form>

        {/* Footer */}
        <motion.p
          variants={childVariants}
          className="text-center text-sm text-neutral-gray"
          style={{ fontFamily: '"SF Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}
        >
          Don't have account?{" "}
          <Link
            to="/account-type"
            className="font-semibold text-primary-green hover:text-primary-green-hover transition-colors duration-200"
          >
            Sign Up
          </Link>
        </motion.p>
      </motion.div>
    </div>
  );
}
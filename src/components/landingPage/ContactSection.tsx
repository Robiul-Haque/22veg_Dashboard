import React, { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";

// ─────────────────────────────────────────────────────────────
// 1. Validation Schema & Types
// ─────────────────────────────────────────────────────────────

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your name")
    .min(2, "Name must be at least 2 characters"),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address")
    .email("Please enter a valid email address"),
  message: z
    .string()
    .trim()
    .min(1, "Please enter your message")
    .min(10, "Message must be at least 10 characters"),
});

export type ContactFormData = z.infer<typeof contactSchema>;

// ─────────────────────────────────────────────────────────────
// 2. Animation Variants (Fast & Smooth, 60fps)
// ─────────────────────────────────────────────────────────────

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const errorTransition = { duration: 0.15, ease: "easeOut" as const };

// ─────────────────────────────────────────────────────────────
// 3. Component Implementation
// ─────────────────────────────────────────────────────────────

/**
 * ContactSection Component
 * Provides a responsive contact info card and a validated message form.
 * Uses react-hook-form + Zod for performant, accessible form handling.
 */
const ContactSection: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  // Initialize react-hook-form with Zod schema resolver
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
    mode: "onTouched",
  });

  /**
   * Handle form submission
   * Simulates an async request, provides user toast feedback, and resets the form.
   */
  const handleFormSubmit = async (data: ContactFormData) => {
    try {
      const apiBase = import.meta.env.VITE_API_BASE_URL || (window.location.hostname === 'localhost' ? 'http://localhost:4000/api/v1' : '/api/v1');
      await fetch(`${apiBase}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      setIsSubmitted(true);
      toast.success("Your message has been sent successfully!", {
        description: `Thank you ${data.name}, we'll get back to you soon.`,
      });
      reset();

      // Reset success state after 4 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 4000);
    } catch {
      toast.error("Failed to send message. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      className="w-full relative py-16 sm:py-20 md:py-24 lg:pt-14 lg:pb-28 bg-white overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 md:px-14 lg:px-20 xl:px-24">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-col items-center gap-12 sm:gap-14 md:gap-16 w-full"
        >
          {/* Header Section */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center text-center max-w-[768px] mx-auto gap-3 sm:gap-4"
          >
            <h2 className="text-[#101828] text-3xl sm:text-4xl md:text-[44px] font-medium font-['Cormorant_Garamond'] leading-tight sm:leading-10">
              Get in Touch
            </h2>
            <p className="text-gray-600 text-lg sm:text-xl font-normal font-['Cormorant_Garamond'] leading-relaxed sm:leading-7 max-w-[686px]">
              Have questions? We're here to help. Reach out and we'll get back
              to you as soon as possible.
            </p>
          </motion.div>

          {/* Two-Column Grid: Reach Us & Send Us a Message */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 xl:gap-16 items-start">
            {/* ───────────────────────────────────────────────
                LEFT COLUMN: Reach Us
            ─────────────────────────────────────────────── */}
            <motion.div
              variants={itemVariants}
              className="w-full flex flex-col gap-6"
            >
              <h3 className="text-[#101828] text-2xl sm:text-3xl font-medium font-['Cormorant_Garamond'] leading-9">
                Reach Us
              </h3>

              <div className="flex flex-col gap-4 sm:gap-5 w-full">
                {/* Email Support Card */}
                <motion.div
                  whileHover={{ y: -3, borderColor: "rgba(36, 80, 22, 0.35)" }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="crisp-btn w-full p-6 sm:p-7 bg-white rounded-2xl border border-neutral-100 shadow-[0_4px_16px_rgba(0,0,0,0.02)] transition-colors duration-200 flex items-center gap-4 sm:gap-5 group"
                >
                  {/* Icon Box */}
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-stone-100 rounded-[12px] flex items-center justify-center shrink-0 text-[#245016] group-hover:bg-[#245016] group-hover:text-white transition-colors duration-200 shadow-xs">
                    <Mail className="w-6 h-6 stroke-[1.8]" />
                  </div>

                  <div className="flex flex-col">
                    <span className="text-[#101828] text-lg sm:text-xl font-medium font-['Cormorant_Garamond'] leading-tight">
                      Email Support
                    </span>
                    <a
                      href="mailto:support@22veg.co.uk"
                      className="text-[#0E5652] hover:text-[#013220] text-base sm:text-lg font-normal font-['Cormorant_Garamond'] leading-relaxed transition-colors duration-200 mt-0.5"
                    >
                      support@22veg.co.uk
                    </a>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* ───────────────────────────────────────────────
                RIGHT COLUMN: Send Us a Message Form
            ─────────────────────────────────────────────── */}
            <motion.div
              variants={itemVariants}
              className="w-full flex flex-col gap-6"
            >
              <h3 className="text-[#101828] text-2xl sm:text-3xl font-medium font-['Cormorant_Garamond'] leading-9">
                Send Us a Message
              </h3>

              <form
                onSubmit={handleSubmit(handleFormSubmit)}
                noValidate
                className="w-full flex flex-col gap-5 sm:gap-6"
              >
                {/* Your Name */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="text-[#364153] text-sm sm:text-base font-medium font-['Cormorant_Garamond'] leading-5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    disabled={isSubmitting}
                    {...register("name")}
                    placeholder="John Smith"
                    aria-invalid={!!errors.name}
                    aria-describedby={
                      errors.name ? "contact-name-error" : undefined
                    }
                    className={`crisp-input w-full h-12 px-4 py-3 bg-white rounded-[10px] border font-['Cormorant_Garamond'] text-base transition-all duration-150 outline-none text-[#0A0A0A] placeholder:text-neutral-400 disabled:bg-neutral-50 disabled:cursor-not-allowed ${errors.name
                        ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                        : "border-neutral-200/90 hover:border-neutral-300 focus:border-[#013220] focus:ring-2 focus:ring-[#013220]/20"
                      }`}
                  />
                  <AnimatePresence mode="wait">
                    {errors.name && (
                      <motion.p
                        id="contact-name-error"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={errorTransition}
                        className="text-red-600 text-xs sm:text-sm font-medium font-['Cormorant_Garamond'] flex items-center gap-1.5 pt-0.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name.message}</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Email Address */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-[#364153] text-sm sm:text-base font-medium font-['Cormorant_Garamond'] leading-5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    disabled={isSubmitting}
                    {...register("email")}
                    placeholder="john@example.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={
                      errors.email ? "contact-email-error" : undefined
                    }
                    className={`crisp-input w-full h-12 px-4 py-3 bg-white rounded-[10px] border font-['Cormorant_Garamond'] text-base transition-all duration-150 outline-none text-[#0A0A0A] placeholder:text-neutral-400 disabled:bg-neutral-50 disabled:cursor-not-allowed ${errors.email
                        ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                        : "border-neutral-200/90 hover:border-neutral-300 focus:border-[#013220] focus:ring-2 focus:ring-[#013220]/20"
                      }`}
                  />
                  <AnimatePresence mode="wait">
                    {errors.email && (
                      <motion.p
                        id="contact-email-error"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={errorTransition}
                        className="text-red-600 text-xs sm:text-sm font-medium font-['Cormorant_Garamond'] flex items-center gap-1.5 pt-0.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email.message}</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-[#364153] text-sm sm:text-base font-medium font-['Cormorant_Garamond'] leading-5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    disabled={isSubmitting}
                    {...register("message")}
                    placeholder="How can we help you?"
                    aria-invalid={!!errors.message}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    className={`crisp-input w-full p-4 bg-white rounded-[10px] border font-['Cormorant_Garamond'] text-base transition-all duration-150 outline-none resize-none min-h-[140px] text-[#0A0A0A] placeholder:text-neutral-400 disabled:bg-neutral-50 disabled:cursor-not-allowed ${errors.message
                        ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                        : "border-neutral-200/90 hover:border-neutral-300 focus:border-[#013220] focus:ring-2 focus:ring-[#013220]/20"
                      }`}
                  />
                  <AnimatePresence mode="wait">
                    {errors.message && (
                      <motion.p
                        id="contact-message-error"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={errorTransition}
                        className="text-red-600 text-xs sm:text-sm font-medium font-['Cormorant_Garamond'] flex items-center gap-1.5 pt-0.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message.message}</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={
                      !isSubmitting
                        ? {
                          y: -2,
                          boxShadow: "0 14px 28px -6px rgba(1, 50, 32, 0.35)",
                        }
                        : undefined
                    }
                    whileTap={!isSubmitting ? { y: 0, scale: 0.99 } : undefined}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="crisp-btn group relative w-full py-3.5 sm:py-4 px-8 bg-[#013220] hover:bg-[#002214] text-white rounded-2xl inline-flex justify-center items-center gap-3 text-xl sm:text-2xl font-semibold font-['Cormorant_Garamond'] shadow-lg shadow-[#013220]/15 transition-all duration-200 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed select-none"
                  >
                    {isSubmitted ? (
                      <>
                        <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                        <span className="font-semibold tracking-wide">
                          Message Sent!
                        </span>
                      </>
                    ) : isSubmitting ? (
                      <>
                        <Loader2 className="w-6 h-6 animate-spin shrink-0 text-white/90" />
                        <span className="font-semibold tracking-wide">
                          Sending...
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="font-semibold tracking-wide">
                          Send Message
                        </span>
                        <Send className="w-5 h-5 sm:w-6 sm:h-6 -rotate-12 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-0.5 shrink-0" />
                      </>
                    )}
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;

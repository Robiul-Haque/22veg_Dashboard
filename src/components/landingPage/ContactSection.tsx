import React, { useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import { Mail, Send, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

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

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error('Please fill in all fields before sending.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      toast.success('Your message has been sent successfully!');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 4000);
    }, 800);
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
          viewport={{ once: true, margin: '-60px' }}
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
              Have questions? We're here to help. Reach out and we'll get back to you as soon as possible.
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
                  whileHover={{ y: -4, borderColor: 'rgba(36, 80, 22, 0.3)' }}
                  className="w-full p-6 sm:p-7 bg-white rounded-2xl border border-neutral-100 shadow-[0_4px_16px_rgba(0,0,0,0.02)] transition-all duration-300 flex items-center gap-4 sm:gap-5 group"
                >
                  {/* Icon Box */}
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-stone-100 rounded-[12px] flex items-center justify-center shrink-0 text-[#245016] group-hover:bg-[#245016] group-hover:text-white transition-colors duration-300 shadow-xs">
                    <Mail className="w-6 h-6 stroke-[1.8]" />
                  </div>

                  <div className="flex flex-col">
                    <span className="text-[#101828] text-lg sm:text-xl font-medium font-['Cormorant_Garamond'] leading-tight">
                      Email Support
                    </span>
                    <a
                      href="mailto:support@ourfamilydocs.com"
                      className="text-[#0E5652] hover:text-[#013220] text-base sm:text-lg font-normal font-['Cormorant_Garamond'] leading-relaxed transition-colors duration-200 mt-0.5"
                    >
                      support@ourfamilydocs.com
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

              <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5 sm:gap-6">
                {/* Your Name */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-name"
                    className="text-[#364153] text-sm sm:text-base font-medium font-['Cormorant_Garamond'] leading-5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Smith"
                    className="w-full h-12 px-4 py-3 bg-white rounded-[10px] border border-neutral-200/80 text-[#0A0A0A] placeholder:text-neutral-400 font-['Cormorant_Garamond'] text-base focus:outline-none focus:ring-2 focus:ring-[#013220]/20 focus:border-[#013220] transition-all duration-200"
                  />
                </div>

                {/* Email Address */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-email"
                    className="text-[#364153] text-sm sm:text-base font-medium font-['Cormorant_Garamond'] leading-5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full h-12 px-4 py-3 bg-white rounded-[10px] border border-neutral-200/80 text-[#0A0A0A] placeholder:text-neutral-400 font-['Cormorant_Garamond'] text-base focus:outline-none focus:ring-2 focus:ring-[#013220]/20 focus:border-[#013220] transition-all duration-200"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-message"
                    className="text-[#364153] text-sm sm:text-base font-medium font-['Cormorant_Garamond'] leading-5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="How can we help you?"
                    className="w-full p-4 bg-white rounded-[10px] border border-neutral-200/80 text-[#0A0A0A] placeholder:text-neutral-400 font-['Cormorant_Garamond'] text-base focus:outline-none focus:ring-2 focus:ring-[#013220]/20 focus:border-[#013220] transition-all duration-200 resize-none min-h-[140px]"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <motion.button
                    whileHover={{ scale: 1.015, translateY: -2 }}
                    whileTap={{ scale: 0.985 }}
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 sm:py-4 px-8 bg-[#013220] hover:bg-[#002214] text-white rounded-2xl inline-flex justify-center items-center gap-3 text-xl sm:text-2xl font-semibold font-['Cormorant_Garamond'] shadow-lg shadow-[#013220]/15 transition-all duration-200 cursor-pointer disabled:opacity-70"
                  >
                    {isSubmitted ? (
                      <>
                        <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                        <span>Message Sent!</span>
                      </>
                    ) : (
                      <>
                        <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                        <Send className="w-5 h-5 sm:w-6 sm:h-6 -rotate-12 transition-transform duration-200" />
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

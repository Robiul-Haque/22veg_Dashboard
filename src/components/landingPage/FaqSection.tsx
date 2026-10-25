import React, { useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

const faqList: FaqItem[] = [
  {
    id: 1,
    question: 'Is my company data secure?',
    answer:
      'Yes, we take security very seriously. All sensitive company and billing information is encrypted end-to-end with enterprise-grade SSL and stored securely in accordance with strict data protection compliance protocols.',
  },
  {
    id: 2,
    question: 'How can I change my delivery address?',
    answer:
      'You can easily update your primary and secondary delivery addresses anytime by navigating to Settings > Company Details or by selecting an alternate delivery location directly at checkout before placing an order.',
  },
  {
    id: 3,
    question: 'How do I contact customer support?',
    answer:
      'Our dedicated customer support team is available via in-app live chat, email at support@22veg.co.uk, or through the Help & Support tab in your account dashboard. We respond swiftly during standard business hours.',
  },
  {
    id: 4,
    question: 'Can I schedule my deliveries in advance?',
    answer:
      'Yes, you can schedule recurring orders or specify precise future delivery dates and time windows during order creation to help plan kitchen operations with confidence.',
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const FaqSection: React.FC = () => {
  // Allow toggling accordions
  const [openIds, setOpenIds] = useState<number[]>([]);

  const toggleFaq = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="faq"
      className="w-full relative py-20 sm:py-24 md:py-28 lg:py-32 bg-white overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 md:px-16 lg:px-24 xl:px-48">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="flex flex-col items-center gap-12 sm:gap-14 md:gap-16 w-full"
        >
          {/* Section Heading */}
          <motion.div variants={itemVariants} className="text-center w-full">
            <h2 className="text-[#101828] text-3xl sm:text-4xl md:text-5xl font-medium font-['Cormorant_Garamond'] leading-tight sm:leading-[48px] tracking-tight">
              Frequently Asked Questions
            </h2>
          </motion.div>

          {/* Accordion FAQ List */}
          <motion.div
            variants={containerVariants}
            className="w-full max-w-[890px] flex flex-col gap-3.5 sm:gap-4 mx-auto"
          >
            {faqList.map((faq) => {
              const isOpen = openIds.includes(faq.id);

              return (
                <motion.div
                  key={faq.id}
                  variants={itemVariants}
                  className={`w-full rounded-2xl transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'bg-neutral-50/70 border border-neutral-200/90 shadow-sm'
                      : 'bg-white hover:bg-neutral-50/50 border border-neutral-200/60 shadow-[0_2px_8px_rgba(0,0,0,0.02)]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-6 sm:px-7 py-5 sm:py-6 flex items-center justify-between text-left cursor-pointer gap-4 transition-colors select-none"
                  >
                    <span className="text-[#101828] text-lg sm:text-xl font-normal font-['Cormorant_Garamond'] leading-7 tracking-wide">
                      {faq.question}
                    </span>

                    {/* Chevron Icon with 180deg animated flip */}
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="shrink-0 flex items-center justify-center text-[#0E5652]"
                    >
                      <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.75]" />
                    </motion.div>
                  </button>

                  {/* Expandable Answer Drawer */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: 'auto',
                          opacity: 1,
                          transition: {
                            height: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
                            opacity: { duration: 0.25, delay: 0.05 },
                          },
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                          transition: {
                            height: { duration: 0.25, ease: 'easeInOut' },
                            opacity: { duration: 0.15 },
                          },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 sm:px-7 pb-6 pt-1 text-neutral-600 text-base sm:text-lg font-normal font-['Cormorant_Garamond'] leading-relaxed border-t border-neutral-200/40">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FaqSection;

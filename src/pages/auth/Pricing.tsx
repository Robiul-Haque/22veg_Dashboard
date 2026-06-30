import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Store, Check, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setPricingTier } from '../../store/features/auth/authSlice';

interface PriceOption {
  amount: string;
  period: string;
  description: string;
}

interface PricingCardProps {
  id: string;
  role: 'venue' | 'supplier';
  title: string;
  isPaid: boolean;
  priceOptions?: PriceOption[];
  freeText?: string;
  features: string[];
  buttonText: string;
  isSelected: boolean;
  onClick: () => void;
  onProceed: () => void;
}

const PricingCard: React.FC<PricingCardProps> = ({
  id,
  role,
  title,
  isPaid,
  priceOptions,
  freeText,
  features,
  buttonText,
  isSelected,
  onClick,
  onProceed,
}) => {
  const IconComponent = role === 'venue' ? Building2 : Store;

  return (
    <motion.div
      id={id}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={`flex flex-col rounded-[20px] bg-white p-8 cursor-pointer transition-all ${
        isSelected
          ? 'border border-[#2F6B49] shadow-[0_12px_40px_rgba(0,0,0,0.06)]'
          : 'border border-[#F2F2F2] shadow-[0_8px_25px_rgba(0,0,0,0.04)]'
      }`}
    >
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <IconComponent className="h-6 w-6 text-[#2F6B49] shrink-0" />
          <h3 className="text-[28px] font-semibold text-[#171515]">
            {title}
          </h3>
        </div>

        {isPaid ? (
          <div className="mt-8 space-y-5">
            {priceOptions?.map((opt, idx) => (
              <div key={idx} className={idx > 0 ? "pt-2" : ""}>
                <h4 className="text-[36px] font-semibold text-[#171515]">
                  {opt.amount}
                </h4>
                <p className="text-lg text-[#555]">
                  {opt.period} &nbsp;•&nbsp; {opt.description}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-8 text-xl font-medium uppercase tracking-wide text-[#2F6B49]">
            {freeText}
          </p>
        )}
      </div>

      {/* Features */}
      <div className="space-y-5 flex-1 my-4">
        {features.map((feature, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E8F6EC] shrink-0">
              <Check
                size={14}
                strokeWidth={3}
                className="text-[#2F6B49]"
              />
            </span>
            <span className="text-[16px] text-[#555]">
              {feature}
            </span>
          </div>
        ))}
      </div>

      {/* Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          if (isSelected) {
            onProceed();
          } else {
            onClick();
          }
        }}
        className={`mt-10 h-14 rounded-xl text-lg font-semibold transition cursor-pointer ${
          isSelected
            ? 'bg-[#04391F] text-white hover:bg-[#022b17]'
            : 'border border-[#2F6B49] bg-white text-[#2F6B49] hover:bg-[#2F6B49] hover:text-white'
        }`}
      >
        {buttonText}
      </button>
    </motion.div>
  );
};

export const Pricing: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const role = useAppSelector((state) => state.auth?.role) || 'venue';
  const selectedPricingTier = useAppSelector((state) => state.auth?.pricingTier);

  // Setup active selection state local fallback
  const [activePlanId, setActivePlanId] = useState<string>(
    selectedPricingTier || (role === 'venue' ? 'venue-monthly' : 'supplier-monthly')
  );

  // Venue (Buyer) Content - Real Content from Mockup
  const venueTitle = "Simple Pricing for Buyers";
  const venueSubtitle = "Compare suppliers, place orders, and manage everything online.";
  const venueFeatures = [
    "Compare supplier prices",
    "Save regular orders",
    "Order & invoice history",
    "Favourite trading partners",
    "Email support",
  ];

  const venuePaidOptions: PriceOption[] = [
    { amount: "£20", period: "(per Month)", description: "Single User" },
    { amount: "£30", period: "(per Month)", description: "Multiple Users" }
  ];

  // Supplier (Seller) Content - Custom Matching Dummy Content
  const supplierTitle = "Simple Pricing for Sellers";
  const supplierSubtitle = "List products, accept orders, and grow your sales online.";
  const supplierFeatures = [
    "List unlimited products",
    "Accept instant orders",
    "Sales & analytics history",
    "Favourite buyer connections",
    "Priority email support",
  ];

  const supplierPaidOptions: PriceOption[] = [
    { amount: "£40", period: "(per Month)", description: "Single User" },
    { amount: "£60", period: "(per Month)", description: "Multiple Users" }
  ];

  const handleSelectPlan = (planId: string) => {
    setActivePlanId(planId);
    dispatch(setPricingTier(planId));
  };

  const handleProceed = (planId: string) => {
    dispatch(setPricingTier(planId));
    if (role === 'venue') {
      navigate('/auth/venue');
    } else {
      navigate('/auth/supplier');
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#F8F8F8] py-24 flex flex-col justify-center">
      <Helmet>
        <title>Pricing Plan | Veneta</title>
      </Helmet>

      {/* Background SVG curve (Inline so it is never broken) */}
      <svg
        className="pointer-events-none absolute bottom-0 left-0 w-full select-none"
        viewBox="0 0 1440 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <path
          d="M0,192L48,197.3C96,203,192,213,288,192C384,171,480,117,576,112C672,107,768,149,864,165.3C960,181,1056,171,1152,144C1248,117,1344,75,1392,53.3L1440,32L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          fill="#DEE4DF"
          fillOpacity="0.3"
        />
      </svg>

      <div className="mx-auto max-w-4xl px-6 w-full z-10">
        {/* Top Back Navigation Link */}
        <div className="w-full mb-8">
          <button
            onClick={() => navigate('/account-type')}
            className="flex items-center gap-2 text-sm text-[#555] hover:text-[#171515] transition-colors font-semibold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        </div>

        {/* Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="text-5xl font-bold text-[#171515] tracking-tight">
            {role === 'venue' ? venueTitle : supplierTitle}
          </h2>
          <p className="mt-5 text-lg text-[#666]">
            {role === 'venue' ? venueSubtitle : supplierSubtitle}
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {role === 'venue' ? (
            <>
              {/* Venue Paid Card */}
              <PricingCard
                id="venue-monthly"
                role="venue"
                title="Venue Account"
                isPaid={true}
                priceOptions={venuePaidOptions}
                features={venueFeatures}
                buttonText="Register as Venue"
                isSelected={activePlanId === 'venue-monthly'}
                onClick={() => handleSelectPlan('venue-monthly')}
                onProceed={() => handleProceed('venue-monthly')}
              />

              {/* Venue Free Card */}
              <PricingCard
                id="venue-free"
                role="venue"
                title="Venue Account"
                isPaid={false}
                freeText="60 DAYS FREE SUBSCRIPTION"
                features={venueFeatures}
                buttonText="60 DAYS FREE SUBSCRIPTION"
                isSelected={activePlanId === 'venue-free'}
                onClick={() => handleSelectPlan('venue-free')}
                onProceed={() => handleProceed('venue-free')}
              />
            </>
          ) : (
            <>
              {/* Supplier Paid Card */}
              <PricingCard
                id="supplier-monthly"
                role="supplier"
                title="Supplier Account"
                isPaid={true}
                priceOptions={supplierPaidOptions}
                features={supplierFeatures}
                buttonText="Register as Supplier"
                isSelected={activePlanId === 'supplier-monthly'}
                onClick={() => handleSelectPlan('supplier-monthly')}
                onProceed={() => handleProceed('supplier-monthly')}
              />

              {/* Supplier Free Card */}
              <PricingCard
                id="supplier-free"
                role="supplier"
                title="Supplier Account"
                isPaid={false}
                freeText="30 DAYS FREE SUBSCRIPTION"
                features={supplierFeatures}
                buttonText="30 DAYS FREE SUBSCRIPTION"
                isSelected={activePlanId === 'supplier-free'}
                onClick={() => handleSelectPlan('supplier-free')}
                onProceed={() => handleProceed('supplier-free')}
              />
            </>
          )}
        </div>
      </div>
    </section>
  );
};
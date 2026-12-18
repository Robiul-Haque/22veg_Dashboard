import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Building2, Store, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { useAppDispatch, useAppSelector } from '../../redux/hook';
import { setPricingTier, setRole } from '../../redux/features/auth/authSlice';
import { useGetSubscriptionOfferQuery } from '../../redux/api/subscriptionOfferApi';
import { isTrialEligible } from '../../lib/subscriptionOffer';

interface PriceOption {
  amount: string;
  period: string;
  description: string;
}

const TruckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 41 34" fill="none" className="h-7 w-auto shrink-0">
    <path d="M15.9074 28.4083C15.9074 30.7371 14.0005 32.625 11.6481 32.625C9.29582 32.625 7.38889 30.7371 7.38889 28.4083M15.9074 28.4083C15.9074 26.0795 14.0005 24.1917 11.6481 24.1917C9.29582 24.1917 7.38889 26.0795 7.38889 28.4083M15.9074 28.4083H24.4259M7.38889 28.4083H6.32407C3.38367 28.4083 1 26.0485 1 23.1375L3.12963 6.27083C3.12963 3.35983 5.5133 1 8.4537 1H20.1667C23.1071 1 25.4907 3.35983 25.4907 6.27083V6.48167M32.9444 28.4083C32.9444 30.7371 31.0375 32.625 28.6852 32.625C26.3329 32.625 24.4259 30.7371 24.4259 28.4083M32.9444 28.4083C32.9444 26.0795 31.0375 24.1917 28.6852 24.1917C26.3329 24.1917 24.4259 26.0795 24.4259 28.4083M32.9444 28.4083H34.0093C36.9497 28.4083 39.3333 26.0485 39.3333 23.1375V19.975M25.4907 6.48167H28.4838C29.9697 6.48167 31.388 7.09645 32.3959 8.1774L35.1587 11.1404M25.4907 6.48167V25.6192M35.1587 11.1404L37.9214 14.1035C38.8292 15.0771 39.3333 16.3536 39.3333 17.6786V19.975M35.1587 11.1404H32.9444C31.7683 11.1404 30.8148 12.0844 30.8148 13.2488V15.7583C30.8148 18.0871 32.7218 19.975 35.0741 19.975H39.3333" stroke="#171515" strokeWidth="2" />
  </svg>
);

interface PricingCardProps {
  id: string;
  role: 'venue' | 'supplier';
  title: string;
  isPaid: boolean;
  priceOptions?: PriceOption[];
  freeText?: string;
  features: string[];
  buttonText: string;
  disabled?: boolean;
  isSelected: boolean;
  onClick: () => void;
  onProceed: () => void;
  isLeft?: boolean;
  customIcon?: React.ReactNode;
}

const PricingCard: React.FC<PricingCardProps> = ({ id, role, title, isPaid, priceOptions, freeText, features, buttonText, disabled = false, isSelected, onClick, onProceed, isLeft = false, customIcon }) => {
  const IconComponent = role === 'venue' ? Building2 : Store;

  return (
    <motion.div
      id={id}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 600, damping: 30 }}
      onClick={isLeft ? onClick : undefined}
      style={{ fontFamily: "'Cormorant Garamond', serif" }}
      className={`flex flex-col cursor-pointer transition-all font-cormorant ${isLeft
        ? 'bg-[#F6F7F4] rounded-3xl border border-forest-green p-6'
        : 'p-6 rounded-[20px] bg-white border border-[#F2F2F2] shadow-[0_8px_25px_rgba(0,0,0,0.04)] self-start w-full'
        } ${isSelected && isLeft ? 'shadow-[0_12px_40px_rgba(0,0,0,0.06)]' : ''}`}
    >
      {/* Header */}
      <div className="mb-4">
        <div className="flex items-center gap-3">
          {customIcon ? (
            customIcon
          ) : (
            <IconComponent className="h-6 w-6 text-primary-green shrink-0" />
          )}
          <h3
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-[28px] font-semibold text-[#171515] font-cormorant"
          >
            {title}
          </h3>
        </div>

        {isPaid ? (
          <div className="mt-4 space-y-4">
            {priceOptions?.map((opt, idx) => (
              <div key={idx} className={`flex items-baseline gap-2 ${idx > 0 ? "pt-2" : ""}`}>
                {role === 'supplier' ? (
                  <div className="flex items-baseline">
                    <span
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      className="text-[20px] font-semibold text-[#1E293B]"
                    >
                      {opt.amount}&nbsp;
                    </span>
                    <span
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      className="text-[16px] font-medium text-[#1E293B]"
                    >
                      {opt.period}
                    </span>
                  </div>
                ) : (
                  <>
                    <h4 className="text-[36px] font-semibold text-[#171515] shrink-0">
                      {opt.amount}
                    </h4>
                    <p className="text-lg text-[#555]">
                      {opt.period}{opt.description ? ` \u00a0\u2022\u00a0 ${opt.description}` : ""}
                    </p>
                  </>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div>
            <p className="mt-4 text-[24px] font-normal text-[#011C12]">
              {freeText}
            </p>
            {role === 'supplier' && (
              <div className="flex items-baseline mt-2">
                <span
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="text-[20px] font-semibold text-[#1E293B]"
                >
                  Commission:&nbsp;
                </span>
                <span
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="text-[16px] font-medium text-[#1E293B]"
                >
                  3% per completed order
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Features */}
      <div className="space-y-4 flex-1 my-3">
        {features.map((feature, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E8F6EC] shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14.4"
                height="14.4"
                viewBox="0 0 15 15"
                fill="none"
              >
                <path
                  d="M12.0001 3.59863L5.40015 10.1986L2.40015 7.19863"
                  stroke="#245016"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="text-[16px] text-[#555]">
              {feature}
            </span>
          </div>
        ))}
      </div>

      {/* Button */}
      <button
        type="button"
        disabled={disabled}
        onClick={(e) => {
          e.stopPropagation();
          if (!disabled) onProceed();
        }}
        className={
          disabled
            ? 'mt-6 h-11 rounded-[18px] text-[16px] font-semibold border border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed flex items-center justify-center'
            : isLeft
              ? 'mt-6 h-11 bg-forest-green text-white text-[18px] rounded-[18px] font-semibold cursor-pointer transition hover:bg-forest-green-hover flex items-center justify-center'
              : 'mt-6 h-11 rounded-[18px] text-[18px] font-semibold transition cursor-pointer border border-forest-green bg-white text-forest-green hover:bg-forest-green hover:text-white flex items-center justify-center'
        }
      >
        {buttonText}
      </button>
    </motion.div>
  );
};

export const Pricing: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const roleQuery = searchParams.get('role');
  const reduxRole = useAppSelector((state) => state.auth?.role);

  const initialRole: 'venue' | 'supplier' =
    (roleQuery === 'supplier' || roleQuery === 'venue')
      ? roleQuery
      : (reduxRole === 'supplier' ? 'supplier' : 'venue');

  const [role, setRoleState] = useState<'venue' | 'supplier'>(initialRole);
  const selectedPricingTier = useAppSelector((state) => state.auth?.pricingTier);
  const { data: offerResponse } = useGetSubscriptionOfferQuery();
  const offer = offerResponse?.data;
  const offerEnabled = offer
    ? isTrialEligible({
        offerActive: offer.active,
        durationDays: offer.durationDays,
        role: offer.role,
        userRole: role === 'supplier' ? 'SUPPLIER' : 'VENUE',
        hasHadPaidOrFreeTrial: false,
        startsAt: offer.startsAt,
        endsAt: offer.endsAt,
      })
    : false;
  const freeOfferLabel = offerEnabled
    ? `${offer?.durationDays ?? 60} DAYS FREE SUBSCRIPTION`
    : 'FREE SUBSCRIPTION NOT CURRENTLY AVAILABLE';

  // Setup active selection state local fallback
  const [activePlanId, setActivePlanId] = useState<string>(
    selectedPricingTier || (initialRole === 'venue' ? 'venue-monthly' : 'supplier-monthly')
  );

  const handleRoleChange = (newRole: 'venue' | 'supplier') => {
    setRoleState(newRole);
    dispatch(setRole(newRole));
    setSearchParams({ role: newRole });
    setActivePlanId(newRole === 'venue' ? 'venue-monthly' : 'supplier-monthly');
  };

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

  // Supplier (Seller) Content
  const supplierTitle = "Simple Pricing for Sellers";
  const supplierSubtitle = "Reach more customers, win more orders, and grow your sales.";
  const supplierFeatures = [
    "Access to verified venues",
    "Receive and manage orders online",
    "Promote your business to new customers",
    "Order & invoice history",
    "Email support",
  ];

  const supplierPaidOptions: PriceOption[] = [
    { amount: "Commission:", period: "3% per completed order. No upfront listing fees.", description: "" }
  ];

  const handleSelectPlan = (planId: string) => {
    setActivePlanId(planId);
    dispatch(setPricingTier(planId));
  };

  const handleProceed = (planId: string) => {
    if ((planId === 'venue-free' || planId === 'supplier-free') && !offerEnabled) {
      return;
    }
    dispatch(setPricingTier(planId));
    dispatch(setRole(role));
    if (planId === 'venue-monthly') {
      navigate('/choose-plan?role=venue');
    } else if (planId === 'supplier-commission' || planId === 'supplier-monthly') {
      navigate('/choose-plan?role=supplier');
    } else if (role === 'venue') {
      navigate('/signup/venue');
    } else {
      navigate('/signup/supplier');
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#FAFAFA] py-8 flex flex-col justify-center font-cormorant text-left">
      <Helmet>
        <title>{role === 'venue' ? 'Venue Pricing' : 'Supplier Pricing'} | 22Veg</title>
        <meta
          name="description"
          content={
            offerEnabled
              ? `Affordable and transparent pricing for venues and suppliers on 22Veg. Simple monthly subscription with a ${offer?.durationDays ?? 60}-day free trial.`
              : 'Affordable and transparent pricing for venues and suppliers on 22Veg.'
          }
        />
        <link rel="canonical" href="https://22veg.co.uk/pricing" />
      </Helmet>

      <div className="mx-auto max-w-4xl px-6 w-full z-10">
        {/* Top Back Navigation Link */}
        <div className="w-full mb-4">
          <button
            onClick={() => navigate('/account-type')}
            className="flex items-center gap-2 text-sm text-[#555] hover:text-[#171515] transition-colors font-semibold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        </div>

        {/* Role Toggle Pills (Venues vs Suppliers) */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex rounded-2xl bg-neutral-200/80 p-1.5 border border-neutral-300">
            <button
              type="button"
              onClick={() => handleRoleChange('venue')}
              className={`px-6 py-2 rounded-xl text-base font-semibold transition-all cursor-pointer font-cormorant ${
                role === 'venue'
                  ? 'bg-white text-forest-green shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Venues (Buyers)
            </button>
            <button
              type="button"
              onClick={() => handleRoleChange('supplier')}
              className={`px-6 py-2 rounded-xl text-base font-semibold transition-all cursor-pointer font-cormorant ${
                role === 'supplier'
                  ? 'bg-white text-forest-green shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Suppliers (Sellers — 3% Commission)
            </button>
          </div>
        </div>

        {/* Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-center font-bold text-[#171515] font-cormorant text-[32px] leading-11 md:text-[48px] md:leading-16"
          >
            {role === 'venue' ? venueTitle : supplierTitle}
          </h2>
          <p
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="mx-auto mt-2 text-center text-[#515151] font-medium font-cormorant w-full max-w-158.5 text-[18px] leading-6.5 md:text-[24px] md:leading-9"
          >
            {role === 'venue' ? venueSubtitle : supplierSubtitle}
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid gap-16 md:grid-cols-2">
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
                isLeft={true}
              />

              {/* Venue Free Card */}
              <PricingCard
                id="venue-free"
                role="venue"
                title="Venue Account"
                isPaid={false}
                freeText={freeOfferLabel}
                features={venueFeatures}
                buttonText={offerEnabled ? freeOfferLabel : 'Currently Unavailable'}
                disabled={!offerEnabled}
                isSelected={activePlanId === 'venue-free'}
                onClick={() => offerEnabled && handleSelectPlan('venue-free')}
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
                isLeft={true}
                customIcon={<TruckIcon />}
              />

              {/* Supplier Free Card */}
              <PricingCard
                id="supplier-free"
                role="supplier"
                title="Supplier Account"
                isPaid={false}
                freeText={freeOfferLabel}
                features={supplierFeatures}
                buttonText={offerEnabled ? freeOfferLabel : 'Currently Unavailable'}
                disabled={!offerEnabled}
                isSelected={activePlanId === 'supplier-free'}
                onClick={() => offerEnabled && handleSelectPlan('supplier-free')}
                onProceed={() => handleProceed('supplier-free')}
                customIcon={<TruckIcon />}
              />
            </>
          )}
        </div>
      </div>
    </section>
  );
};
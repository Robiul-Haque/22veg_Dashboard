import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, Sparkles, ShieldCheck } from "lucide-react";
import Button from "./Button";

interface UpgradePlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPlanName?: string;
  onConfirmUpgrade: (planName: string, price: number) => void;
  isSupplier?: boolean;
}

interface PlanOption {
  id: string;
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export const UpgradePlanModal: React.FC<UpgradePlanModalProps> = ({isOpen,onClose,currentPlanName = "Single User Plan",onConfirmUpgrade,isSupplier = false}) => {
  const plans: PlanOption[] = isSupplier
    ? [
        {
          id: "supplier-single",
          name: "Supplier Single User Plan",
          price: 30,
          period: "per month",
          description: "Ideal for small suppliers managing single user access.",
          features: [
            "1 Team Member Account",
            "Unlimited Orders & Invoices",
            "Standard Product Pricing Management",
            "Basic Analytics",
          ],
        },
        {
          id: "supplier-multi",
          name: "Supplier Multiple Users Plan",
          price: 50,
          period: "per month",
          description: "Perfect for growing suppliers with team & sales staff.",
          popular: true,
          features: [
            "Unlimited Team Members & Roles",
            "Custom Price Lists & Volume Discounts",
            "Advanced Sales Analytics & Export",
            "Priority Support & Credit Request Management",
          ],
        },
        {
          id: "supplier-enterprise",
          name: "Supplier Enterprise Plan",
          price: 99,
          period: "per month",
          description: "Built for large distributor hubs needing dedicated integration.",
          features: [
            "Dedicated Account Manager",
            "Custom ERP / Accounting Integrations",
            "Custom SLAs & 24/7 Phone Support",
            "Multi-depot & Bulk Order Dispatching",
          ],
        },
      ]
    : [
        {
          id: "venue-single",
          name: "Venue Starter Plan",
          price: 20,
          period: "per month",
          description: "Essential ordering features for single venue operations.",
          features: [
            "1 Venue Location Account",
            "Unlimited Orders & Supplier Connectivity",
            "Standard Order Templates",
            "Email Invoicing",
          ],
        },
        {
          id: "venue-multi",
          name: "Venue Pro Plan",
          price: 40,
          period: "per month",
          description: "For busy kitchens & multi-staff venues requiring collaboration.",
          popular: true,
          features: [
            "Multiple Team Accounts & Managers",
            "Automated Compare Supplier Prices",
            "Advanced Spending Analytics & Reports",
            "Priority Support & Statement Exports",
          ],
        },
        {
          id: "venue-enterprise",
          name: "Venue Enterprise Plan",
          price: 80,
          period: "per month",
          description: "For restaurant groups, multi-unit venues & chains.",
          features: [
            "Unlimited Venues & Branch Outlets",
            "Custom Purchasing Approval Workflows",
            "POS & Inventory Software Integrations",
            "Dedicated Support Manager",
          ],
        },
      ];

  const [selectedPlanId, setSelectedPlanId] = useState<string>(
    plans[1]?.id || plans[0].id
  );
  const [upgrading, setUpgrading] = useState(false);

  if (!isOpen) return null;

  const selectedPlan = plans.find((p) => p.id === selectedPlanId) || plans[0];

  const handleConfirm = async () => {
    setUpgrading(true);
    await new Promise((r) => setTimeout(r, 600));
    setUpgrading(false);
    onConfirmUpgrade(selectedPlan.name, selectedPlan.price);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/50 backdrop-blur-xs font-cormorant">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative w-full max-w-4xl rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E5E7EB] my-8 text-left"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header */}
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#013220] text-xs font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>UPGRADE SUBSCRIPTION</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#111827]">
              Choose Your Subscription Plan
            </h2>
            <p className="text-sm sm:text-base text-[#6B7280] mt-1">
              Select the plan that best fits your business needs. Upgrade or downgrade anytime.
            </p>
          </div>

          {/* Plan Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {plans.map((plan) => {
              const isSelected = selectedPlanId === plan.id;
              const isCurrent =
                currentPlanName.toLowerCase().includes(plan.name.toLowerCase()) ||
                plan.name.toLowerCase().includes(currentPlanName.toLowerCase());

              return (
                <div
                  key={plan.id}
                  onClick={() => setSelectedPlanId(plan.id)}
                  className={`relative flex flex-col justify-between p-5 rounded-2xl border-2 transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#013220] bg-[#F6FBF8] shadow-md"
                      : "border-gray-200 bg-white hover:border-gray-300"
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 right-4 bg-[#013220] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-xs">
                      Popular
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="font-bold text-base text-[#111827]">
                        {plan.name}
                      </h3>
                      {isCurrent && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 shrink-0">
                          Current
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-[#6B7280] mb-4 min-h-8">
                      {plan.description}
                    </p>

                    <div className="mb-4">
                      <span className="text-3xl font-extrabold text-[#013220]">
                        £{plan.price}
                      </span>
                      <span className="text-xs text-gray-500 ml-1">
                        /{plan.period.replace("per ", "")}
                      </span>
                    </div>

                    <ul className="space-y-2 mb-4">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-[#374151]">
                          <Check className="w-3.5 h-3.5 text-[#013220] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02, y: -1 }}
                      whileTap={{ scale: 0.96 }}
                      transition={{ type: "spring", stiffness: 450, damping: 18 }}
                      onClick={() => setSelectedPlanId(plan.id)}
                      className={`w-full py-2 px-3 rounded-xl font-bold text-xs transition cursor-pointer shadow-xs ${
                        isSelected
                          ? "bg-[#013220] hover:bg-[#002214] text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {isSelected ? "Selected" : "Select Plan"}
                    </motion.button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Modal Footer / Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-2 text-xs text-[#6B7280]">
              <ShieldCheck className="w-4 h-4 text-[#013220]" />
              <span>Secure checkout. Change or cancel plan anytime.</span>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              <Button variant="secondary" onClick={onClose}>
                Cancel
              </Button>
              <Button onClick={handleConfirm} disabled={upgrading}>
                {upgrading ? "Upgrading..." : `Confirm Upgrade (${selectedPlan.name})`}
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

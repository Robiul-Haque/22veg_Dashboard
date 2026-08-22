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
}

export const UpgradePlanModal: React.FC<UpgradePlanModalProps> = ({
  isOpen,
  onClose,
  currentPlanName = "Single User Plan",
  onConfirmUpgrade,
  isSupplier = false,
}) => {
  const plans: PlanOption[] = isSupplier
    ? [
        {
          id: "supplier-single",
          name: "Single User Plan",
          price: 20,
          period: "per month",
          description: "Reach more customers, win more orders, and grow your sales.",
          features: [
            "1 User Account",
            "Access to verified venues",
            "Receive and manage orders online",
            "Promote your business to new customers",
            "Order & invoice history",
            "Email support",
          ],
        },
        {
          id: "supplier-multi",
          name: "Multiple Users Plan",
          price: 30,
          period: "per month",
          description: "Reach more customers, win more orders, and grow your sales with your team.",
          features: [
            "Multiple User Accounts",
            "Access to verified venues",
            "Receive and manage orders online",
            "Promote your business to new customers",
            "Order & invoice history",
            "Email support",
          ],
        },
      ]
    : [
        {
          id: "venue-single",
          name: "Single User Plan",
          price: 20,
          period: "per month",
          description: "Compare suppliers, place orders, and manage everything online.",
          features: [
            "1 User Account",
            "Compare supplier prices",
            "Save regular orders",
            "Order & invoice history",
            "Favourite trading partners",
            "Email support",
          ],
        },
        {
          id: "venue-multi",
          name: "Multiple Users Plan",
          price: 30,
          period: "per month",
          description: "Compare suppliers, place orders, and manage everything online with your team.",
          features: [
            "Multiple User Accounts",
            "Compare supplier prices",
            "Save regular orders",
            "Order & invoice history",
            "Favourite trading partners",
            "Email support",
          ],
        },
      ];

  const defaultSelection = plans.find(
    (p) => !currentPlanName.toLowerCase().includes(p.name.toLowerCase())
  ) || plans[1] || plans[0];

  const [selectedPlanId, setSelectedPlanId] = useState<string>(defaultSelection.id);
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
          className="relative w-full max-w-3xl rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E5E7EB] my-8 text-left"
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
              <span>SUBSCRIPTION PLANS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#111827]">
              Choose Your Subscription Plan
            </h2>
            <p className="text-sm sm:text-base text-[#6B7280] mt-1">
              Select the plan that best fits your business needs. Switch between single and multiple users anytime.
            </p>
          </div>

          {/* Plan Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
            {plans.map((plan) => {
              const isSelected = selectedPlanId === plan.id;
              const isCurrent =
                currentPlanName.toLowerCase().includes(plan.name.toLowerCase()) ||
                plan.name.toLowerCase().includes(currentPlanName.toLowerCase());

              return (
                <div
                  key={plan.id}
                  onClick={() => setSelectedPlanId(plan.id)}
                  className={`relative flex flex-col justify-between p-5 sm:p-6 rounded-2xl border-2 transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#013220] bg-[#F6FBF8] shadow-md"
                      : "border-gray-200 bg-white hover:border-gray-300"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="font-bold text-lg text-[#111827]">
                        {plan.name}
                      </h3>
                      {isCurrent && (
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#013220]/10 text-[#013220] shrink-0">
                          Current Plan
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-[#6B7280] mb-4 min-h-10">
                      {plan.description}
                    </p>

                    <div className="mb-4">
                      <span className="text-3xl sm:text-4xl font-extrabold text-[#013220]">
                        £{plan.price}
                      </span>
                      <span className="text-xs text-gray-500 ml-1.5 font-medium">
                        /{plan.period.replace("per ", "")}
                      </span>
                    </div>

                    <ul className="space-y-2.5 mb-5">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-[#374151]">
                          <Check className="w-4 h-4 text-[#013220] shrink-0 mt-0.5" />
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
                      className={`w-full py-2.5 px-4 rounded-xl font-bold text-sm transition cursor-pointer shadow-xs ${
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
              <span>Secure billing. Change or cancel plan anytime.</span>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              <Button variant="secondary" onClick={onClose}>
                Cancel
              </Button>
              <Button onClick={handleConfirm} disabled={upgrading}>
                {upgrading ? "Updating..." : `Confirm Selection (${selectedPlan.name})`}
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

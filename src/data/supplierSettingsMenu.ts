import {
  Building2,
  User,
  CreditCard,
  Users,
  Bell,
  Shield,
  Receipt,
} from "lucide-react";

export const supplierSettingsMenu = [
  {
    label: "Company Details",
    path: "company-details",
    icon: Building2,
  },
  {
    label: "Account owner",
    path: "account-owner",
    icon: User,
  },
  {
    label: "Payment Details",
    path: "payment-details",
    icon: CreditCard,
  },
  {
    label: "Team Members",
    path: "team-members",
    icon: Users,
  },
  {
    label: "Notifications",
    path: "notifications",
    icon: Bell,
  },
  {
    label: "Security",
    path: "security",
    icon: Shield,
  },
  {
    label: "Billing & Subscription",
    path: "billing-subscription",
    icon: Receipt,
  },
];

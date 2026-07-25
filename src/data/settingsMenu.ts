import {
  Building2,
  User,
  CreditCard,
  Users,
  Bell,
  Shield,
  Receipt,
  CircleHelp,
} from "lucide-react";

export const settingsMenu = [
  {
    label: "Company Details",
    path: "company-datails",
    icon: Building2,
  },
  {
    label: "Account Owner",
    path: "account-owner",
    icon: User,
  },
  {
    label: "Payment Details",
    path: "payment-datails",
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
    path: "billing-subscriptions",
    icon: Receipt,
  },
  {
    label: "Help & Support",
    path: "help-support",
    icon: CircleHelp,
  },
];
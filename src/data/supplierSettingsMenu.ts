import { Building2, User, CreditCard, Users, Bell, Shield, PoundSterling, Truck, CircleHelp } from "lucide-react";

export const supplierSettingsMenu = [
  {
    label: "Company Details",
    path: "company",
    icon: Building2,
  },
  {
    label: "Delivery Details",
    path: "delivery",
    icon: Truck,
  },
  {
    label: "Account Owner",
    path: "owner",
    icon: User,
  },
  {
    label: "Payment Details",
    path: "payment",
    icon: CreditCard,
  },
  {
    label: "Team Members",
    path: "team",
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
    path: "billing",
    icon: PoundSterling,
  },
  {
    label: "Help & Support",
    path: "help",
    icon: CircleHelp,
  },
];
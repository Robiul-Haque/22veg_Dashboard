export interface DeliveryAddressItem {
  id: string;
  title: string;
  address: string;
}

export interface CompanySettings {
  id?: string;
  companyName: string;
  tradingName: string;
  registrationNumber: string;
  yearsInBusiness: string;
  vatNumber: string;
  tradingAddress: string;
  registrationAddress: string;
  deliveryAddress: string;
  deliveryAddresses?: DeliveryAddressItem[];
  deliveryWindows?: string[];
  deliveryWindow?: string;
  deliveryInstructions?: string;
  accessInstructions?: string;
}

export type DeliveryDay =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday"
  | "Bank Holidays";

export type DeliveryArea =
  | "London – All"
  | "Zone 1 & 2"
  | "Zone 3 & 4"
  | "Zone 5 & 6"
  | "Zone 7 & 8"
  | "Outside London";

export type DeliveryWindow =
  | "ASAP (May incur additional fee)"
  | "00:00–05:00"
  | "05:00–07:00"
  | "07:00–10:00"
  | "10:00–13:00"
  | "13:00–15:00"
  | "15:00–18:00"
  | "18:00–20:00"
  | "20:00–24:00";

export interface DeliverySettings {
  id?: string;
  minOrderForFreeDelivery: number;
  dontAcceptBelowMinimum: boolean;
  deliveryFee: number;
  deliveryDays: DeliveryDay[];
  deliveryArea: DeliveryArea;
  deliveryAreas?: string[];
  deliveryWindow?: DeliveryWindow;
  deliveryWindows?: DeliveryWindow[];
}

export interface AccountOwnerSettings {
  id?: string;
  fullName: string;
  email: string;
  phone?: string;
  phoneNumber?: string;
  position: string;
  avatar?: string | null;
}

export interface PaymentSettings {
  id?: string;
  accountName: string;
  accountNumber: string;
  bankName: string;
  sortCode: string;
  bankAddress: string;
}

export interface NotificationSettingItem {
  id: string;
  title: string;
  description: string;
  enabled: boolean;
  userId?: string;
}

export interface TeamMemberItem {
  id: string;
  fullName: string;
  email: string;
  role?: string;
  position?: string;
  phone?: string | null;
  permissions?: Record<string, boolean> | string[] | string | null;
  avatar?: string;
  invitedAt?: string;
  ownerId?: string;
}

export interface InviteTeamMemberPayload {
  fullName: string;
  email: string;
  position: string;
  phone?: string;
  permissions: Record<string, boolean>;
}

export interface BillingPlanInfo {
  name: string;
  price: number;
  status: string;
}

export interface BillingInfoCard {
  id: number;
  label: string;
  value: string;
}

export interface BillingInvoiceItem {
  id: string;
  date: string;
  amount: string;
  status: "Paid" | "Failed" | "Pending" | "On Account";
}

export interface BillingSubscriptionData {
  plan: BillingPlanInfo;
  infoCards: BillingInfoCard[];
  invoices: BillingInvoiceItem[];
}

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  phone?: string | null;
  position?: string | null;
  avatar?: string | null;
  role: 'VENUE' | 'SUPPLIER' | 'ADMIN';
  isActive: boolean;
  company?: {
    companyName: string;
    tradingName?: string | null;
  };
}

export interface AuthSuccessData {
  user: UserProfile;
  accessToken: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterVenuePayload {
  company: {
    companyName: string;
    tradingName?: string;
    registrationNumber: string;
    yearsInBusiness?: string;
    vatNumber?: string;
    tradingAddress: string;
    registrationAddress: string;
  };
  accountOwner: {
    fullName: string;
    email: string;
    phoneNumber: string;
    position: string;
    password: string;
    confirmPassword: string;
  };
  deliveryContact?: {
    fullName: string;
    email: string;
    phoneNumber: string;
    position: string;
    deliveryAddress: string;
    sameAsTradingAddress?: boolean;
  };
  finance?: {
    accountantName: string;
    accountantEmail: string;
    accountantPhone: string;
    directorName: string;
    directorEmail: string;
    directorPhone: string;
  };
  payment?: {
    paymentMethod?: 'card' | 'credit';
    accountName: string;
    accountNumber: string;
    bankName: string;
    sortCode: string;
    bankAddress: string;
  };
  deliveryWindow?: string;
  deliveryWindows?: string[];
  tradeReferences?: Array<{
    companyName: string;
    emailAddress: string;
    contactAddress: string;
    phoneNumber: string;
    yearsTrading: string;
  }>;
  teamMembers?: Array<{
    fullName: string;
    email: string;
    position: string;
    phone: string;
    permissions: string[];
  }>;
  hearAboutUs?: string;
  agreeToTerms: boolean;
  pricingTier?: string;
}

export interface RegisterSupplierPayload {
  company: {
    companyName: string;
    tradingName?: string;
    registrationNumber: string;
    yearsInBusiness?: string;
    vatNumber?: string;
    businessAddress: string;
  };
  accountOwner: {
    fullName: string;
    email: string;
    phoneNumber: string;
    position: string;
    password: string;
    confirmPassword: string;
  };
  finance?: {
    accountantName: string;
    accountantEmail: string;
    accountantPhone: string;
    directorName: string;
    directorEmail: string;
    directorPhone: string;
  };
  payment?: {
    accountName: string;
    accountNumber: string;
    bankName: string;
    sortCode: string;
    bankAddress: string;
  };
  delivery?: {
    minOrderValue?: string;
    dontAcceptBelowMin?: boolean;
    deliveryFee?: string;
    deliveryDays?: string[];
    deliveryAreas?: string[];
    deliveryWindows?: string[];
  };
  teamMembers?: Array<{
    fullName: string;
    email: string;
    position: string;
    phone: string;
    permissions: string[];
  }>;
  agreeToTerms: boolean;
  pricingTier?: string;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface ResetPasswordPayload {
  token: string;
  password: string;
  confirmPassword: string;
}

export interface MessageResponse {
  message: string;
}

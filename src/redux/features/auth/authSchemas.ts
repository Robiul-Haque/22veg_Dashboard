import { z } from 'zod';

// Reusable schemas
const stringRequired = (msg: string) => z.string().min(1, { message: msg });

// Onboarding Entry Schemas
export const loginSchema = z.object({
  email: z.string().min(1, { message: 'Email address is required' }).email({ message: 'Invalid email address' }),
  password: z.string().min(1, { message: 'Password is required' }),
});

export type LoginFormData = z.infer<typeof loginSchema>;

// Forgot & Reset Password Schemas
export const forgotPasswordSchema = z.object({
  email: z.string().min(1, { message: 'Email address is required' }).email({ message: 'Invalid email address' }),
});

export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z.object({
  token: z
    .string()
    .min(1, { message: '6-digit verification code (OTP) is required' })
    .regex(/^\d{6}$/, { message: 'Verification code must be exactly 6 digits' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
  confirmPassword: z.string().min(6, { message: 'Confirm password must be at least 6 characters' }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ['confirmPassword'],
});

export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

// Venue specific schemas (9 Steps)
export const venueSchemas = {
  step1: z.object({
    companyName: stringRequired('Company name is required'),
    tradingName: z.string().optional(),
    registrationNumber: stringRequired('Registration number is required'),
    yearsInBusiness: stringRequired('Years in business is required'),
    vatNumber: z.string().optional(),
    tradingAddress: stringRequired('Trading address is required'),
    registrationAddress: stringRequired('Registration address is required'),
  }),
  step2: z.object({
    fullName: stringRequired('Full name is required'),
    email: z.string().email({ message: 'Invalid email address' }),
    phoneNumber: stringRequired('Phone number is required'),
    position: stringRequired('Position is required'),
    password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
    confirmPassword: z.string().min(6, { message: 'Confirm password must be at least 6 characters' }),
  }).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  }),
  step3: z.object({
    fullName: stringRequired('Full name is required'),
    email: z.string().email({ message: 'Invalid email address' }),
    phoneNumber: stringRequired('Phone number is required'),
    position: stringRequired('Position is required'),
    deliveryAddress: stringRequired('Delivery address is required'),
    sameAsTradingAddress: z.boolean().optional(),
  }),
  step4: z.object({
    accountantName: stringRequired('Accountant name is required'),
    accountantEmail: z.string().email({ message: 'Invalid email address' }),
    accountantPhone: stringRequired('Accountant phone number is required'),
    directorName: stringRequired('Company director name is required'),
    directorEmail: z.string().email({ message: 'Invalid email address' }),
    directorPhone: stringRequired('Company director phone number is required'),
  }),
  step5: z.object({
    paymentMethod: z.enum(['card', 'credit']),
    accountName: stringRequired('Account name is required'),
    accountNumber: stringRequired('Account number is required'),
    bankName: stringRequired('Bank name is required'),
    sortCode: stringRequired('Sort code is required'),
    bankAddress: stringRequired('Bank address is required'),
  }),
  step6: z.object({
    deliveryWindows: z.array(z.string()).optional(),
    deliveryWindow: z.string().optional(),
  }).refine(
    (data) => (data.deliveryWindows && data.deliveryWindows.length > 0) || (Boolean(data.deliveryWindow && data.deliveryWindow.trim().length > 0)),
    {
      message: 'Select at least one preferred delivery time slot',
      path: ['deliveryWindows'],
    }
  ),
  step7: z.object({
    reference1CompanyName: stringRequired('Company name is required for reference 1'),
    reference1EmailAddress: z.string().email({ message: 'Invalid email address' }),
    reference1ContactAddress: stringRequired('Contact address is required for reference 1'),
    reference1PhoneNumber: stringRequired('Phone number is required for reference 1'),
    reference1YearsTrading: stringRequired('Years trading together is required for reference 1'),
    reference2CompanyName: stringRequired('Company name is required for reference 2'),
    reference2EmailAddress: z.string().email({ message: 'Invalid email address' }),
    reference2ContactAddress: stringRequired('Contact address is required for reference 2'),
    reference2PhoneNumber: stringRequired('Phone number is required for reference 2'),
    reference2YearsTrading: stringRequired('Years trading together is required for reference 2'),
  }),
  step8: z.object({
    teamMembers: z.array(
      z.object({
        fullName: z.string().min(1, { message: 'Full name is required' }),
        email: z.string().email({ message: 'Invalid email address' }),
        position: z.string().min(1, { message: 'Position is required' }),
        phone: z.string().min(1, { message: 'Phone number is required' }),
        permissions: z.array(z.string()).default([]),
      })
    ).optional().default([]),
  }),
  step9: z.object({
    hearAboutUs: stringRequired('Please select how you heard about us'),
    agreeToTerms: z.boolean().refine((val) => val === true, {
      message: 'You must agree to the terms and conditions',
    }),
  }),
};

// Supplier specific schemas (8 Steps)
export const supplierSchemas = {
  step1: z.object({
    companyName: stringRequired('Company name is required'),
    tradingName: z.string().optional(),
    registrationNumber: stringRequired('Registration number is required'),
    yearsInBusiness: stringRequired('Years in business is required'),
    vatNumber: z.string().optional(),
    businessAddress: stringRequired('Business address is required'),
  }),
  step2: z.object({
    fullName: stringRequired('Full name is required'),
    email: z.string().email({ message: 'Invalid email address' }),
    phoneNumber: stringRequired('Phone number is required'),
    position: stringRequired('Position is required'),
    password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
    confirmPassword: z.string().min(6, { message: 'Confirm password must be at least 6 characters' }),
  }).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  }),
  step3: z.object({
    accountantName: stringRequired('Accountant name is required'),
    accountantEmail: z.string().email({ message: 'Invalid email address' }),
    accountantPhone: stringRequired('Accountant phone number is required'),
    directorName: stringRequired('Company director name is required'),
    directorEmail: z.string().email({ message: 'Invalid email address' }),
    directorPhone: stringRequired('Company director phone number is required'),
  }),
  step4: z.object({
    accountName: stringRequired('Account name is required'),
    accountNumber: stringRequired('Account number is required'),
    bankName: stringRequired('Bank name is required'),
    sortCode: stringRequired('Sort code is required'),
    bankAddress: stringRequired('Bank address is required'),
  }),
  step5: z.object({
    minOrderValue: z
      .string()
      .min(1, { message: 'Minimum order value is required' })
      .refine(
        (val) => {
          const cleaned = val.replace(/[^0-9.]/g, '');
          return cleaned.length > 0 && !isNaN(Number(cleaned)) && Number(cleaned) >= 0;
        },
        { message: 'Please enter a valid amount (e.g. 50.00)' }
      ),
    dontAcceptBelowMin: z.boolean().optional().default(false),
    deliveryFee: z
      .string()
      .min(1, { message: 'Delivery fee is required' })
      .refine(
        (val) => {
          const cleaned = val.replace(/[^0-9.]/g, '');
          return cleaned.length > 0 && !isNaN(Number(cleaned)) && Number(cleaned) >= 0;
        },
        { message: 'Please enter a valid amount (e.g. 10.00)' }
      ),
    deliveryDays: z.array(z.string()).min(1, { message: 'Select at least one delivery day' }),
    deliveryAreas: z.array(z.string()).min(1, { message: 'Select at least one delivery area' }),
    deliveryWindows: z.array(z.string()).min(1, { message: 'Select at least one delivery time window' }),
  }),
  step6: z.object({
    teamMembers: z.array(
      z.object({
        fullName: z.string().min(1, { message: 'Full name is required' }),
        email: z.string().email({ message: 'Invalid email address' }),
        position: z.string().min(1, { message: 'Position is required' }),
        phone: z.string().min(1, { message: 'Phone number is required' }),
        permissions: z.array(z.string()).default([]),
      })
    ).optional().default([]),
  }),
  step7: z.object({
    agreeToTerms: z.boolean().refine((val) => val === true, {
      message: 'You must agree to the terms and conditions',
    }),
    agreeToAutoAcceptOrders: z.boolean().refine((val) => val === true, {
      message: 'You must agree to automatic order acceptance',
    }),
  }),
};

export type VenueSchemas = typeof venueSchemas;
export type SupplierSchemas = typeof supplierSchemas;

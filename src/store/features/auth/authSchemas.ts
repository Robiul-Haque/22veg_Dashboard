import { z } from 'zod';

// Reusable schemas
const stringRequired = (msg: string) => z.string().min(1, { message: msg });

// Onboarding Entry Schemas
export const loginSchema = z.object({
  name: stringRequired('Full name is required'),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
});

export type LoginFormData = z.infer<typeof loginSchema>;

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
    paymentMethod: z.enum(['directDebit', 'bankTransfer']),
    sameAsDeliveryAddress: z.boolean().default(true),
    billingAddressLine1: z.string().optional(),
    billingAddressLine2: z.string().optional(),
    billingTownCity: z.string().optional(),
    billingPostcode: z.string().optional(),
  }).superRefine((data, ctx) => {
    if (!data.sameAsDeliveryAddress) {
      if (!data.billingAddressLine1 || data.billingAddressLine1.trim() === '') {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Billing address line 1 is required',
          path: ['billingAddressLine1'],
        });
      }
      if (!data.billingTownCity || data.billingTownCity.trim() === '') {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Town/City is required',
          path: ['billingTownCity'],
        });
      }
      if (!data.billingPostcode || data.billingPostcode.trim() === '') {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Postcode is required',
          path: ['billingPostcode'],
        });
      }
    }
  }),
  step6: z.object({
    preferredDays: z.array(z.string()).min(1, { message: 'Select at least one preferred delivery day' }),
    deliveryWindow: z.string().min(1, { message: 'Select a preferred delivery window' }),
    deliveryInstructions: z.string().optional(),
    accessDetails: z.string().optional(),
  }),
  step7: z.object({
    reference1CompanyName: stringRequired('Company name is required for reference 1'),
    reference1ContactName: stringRequired('Contact name is required for reference 1'),
    reference1ContactEmail: z.string().email({ message: 'Invalid email address' }),
    reference1ContactPhone: stringRequired('Phone number is required for reference 1'),
    reference2CompanyName: stringRequired('Company name is required for reference 2'),
    reference2ContactName: stringRequired('Contact name is required for reference 2'),
    reference2ContactEmail: z.string().email({ message: 'Invalid email address' }),
    reference2ContactPhone: stringRequired('Phone number is required for reference 2'),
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
  step9: z.object({}),
};

// Supplier specific schemas (8 Steps)
export const supplierSchemas = {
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
    serviceType: stringRequired('Service type is required'),
  }),
  step4: z.object({
    serviceAreas: z.array(z.string()).min(1, { message: 'Select at least one service area' }),
  }),
  step5: z.object({
    experience: z.coerce.number().min(0, { message: 'Years of experience must be 0 or more' }),
  }),
  step6: z.object({
    portfolioLinks: z.array(z.string().url()).min(1, { message: 'Provide at least one valid portfolio link' }),
  }),
  step7: z.object({
    availability: stringRequired('Availability schedule is required'),
  }),
  step8: z.object({
    termsAccepted: z.boolean().refine((val) => val === true, {
      message: 'You must accept the terms and conditions',
    }),
  }),
};

export type VenueSchemas = typeof venueSchemas;
export type SupplierSchemas = typeof supplierSchemas;
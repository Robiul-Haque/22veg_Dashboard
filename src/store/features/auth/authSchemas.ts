import { z } from 'zod';

// Reusable schemas
const stringRequired = (msg: string) => z.string().min(1, { message: msg });

// Onboarding Entry Schemas
export const loginSchema = z.object({
  name: stringRequired('Full name is required'),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
});

export type LoginFormData = z.infer<typeof loginSchema>;

// Venue specific schemas (8 Steps)
export const venueSchemas = {
  step1: z.object({
    firstName: stringRequired('First name is required'),
    lastName: stringRequired('Last name is required'),
    email: z.string().email({ message: 'Invalid email address' }),
  }),
  step2: z.object({
    businessName: stringRequired('Business name is required'),
    businessType: stringRequired('Business type is required'),
  }),
  step3: z.object({
    address: stringRequired('Address is required'),
    city: stringRequired('City is required'),
    zipCode: stringRequired('Zip Code is required'),
  }),
  step4: z.object({
    capacity: z.coerce.number().min(1, { message: 'Capacity must be greater than 0' }),
  }),
  step5: z.object({
    amenities: z.array(z.string()).min(1, { message: 'Select at least one amenity' }),
  }),
  step6: z.object({
    pricing: z.coerce.number().min(0, { message: 'Pricing must be a positive number' }),
  }),
  step7: z.object({
    images: z.array(z.string()).min(1, { message: 'Upload at least one image' }),
  }),
  step8: z.object({
    termsAccepted: z.boolean().refine((val) => val === true, {
      message: 'You must accept the terms and conditions',
    }),
  }),
};

// Supplier specific schemas (7 Steps)
export const supplierSchemas = {
  step1: z.object({
    firstName: stringRequired('First name is required'),
    lastName: stringRequired('Last name is required'),
    email: z.string().email({ message: 'Invalid email address' }),
  }),
  step2: z.object({
    serviceType: stringRequired('Service type is required'),
    companyName: stringRequired('Company name is required'),
  }),
  step3: z.object({
    serviceAreas: z.array(z.string()).min(1, { message: 'Select at least one service area' }),
  }),
  step4: z.object({
    experience: z.coerce.number().min(0, { message: 'Years of experience must be 0 or more' }),
  }),
  step5: z.object({
    portfolioLinks: z.array(z.string().url()).min(1, { message: 'Provide at least one valid portfolio link' }),
  }),
  step6: z.object({
    availability: stringRequired('Availability schedule is required'),
  }),
  step7: z.object({
    termsAccepted: z.boolean().refine((val) => val === true, {
      message: 'You must accept the terms and conditions',
    }),
  }),
};

export type VenueSchemas = typeof venueSchemas;
export type SupplierSchemas = typeof supplierSchemas;

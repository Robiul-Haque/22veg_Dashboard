import { type VenueSchemas, type SupplierSchemas, venueSchemas, supplierSchemas } from '../store/features/auth/authSchemas';

export interface AuthStepConfig<T> {
  id: string;
  title: string;
  path: string;
  schemaKey: keyof T;
}

export const venueConfig: AuthStepConfig<VenueSchemas>[] = [
  { id: 'step1', title: 'Profile', path: 'step-1', schemaKey: 'step1' },
  { id: 'step2', title: 'Business Details', path: 'step-2', schemaKey: 'step2' },
  { id: 'step3', title: 'Location', path: 'step-3', schemaKey: 'step3' },
  { id: 'step4', title: 'Capacity', path: 'step-4', schemaKey: 'step4' },
  { id: 'step5', title: 'Amenities', path: 'step-5', schemaKey: 'step5' },
  { id: 'step6', title: 'Pricing', path: 'step-6', schemaKey: 'step6' },
  { id: 'step7', title: 'Gallery', path: 'step-7', schemaKey: 'step7' },
  { id: 'step8', title: 'Terms', path: 'step-8', schemaKey: 'step8' },
];

export const supplierConfig: AuthStepConfig<SupplierSchemas>[] = [
  { id: 'step1', title: 'Profile', path: 'step-1', schemaKey: 'step1' },
  { id: 'step2', title: 'Service Details', path: 'step-2', schemaKey: 'step2' },
  { id: 'step3', title: 'Service Areas', path: 'step-3', schemaKey: 'step3' },
  { id: 'step4', title: 'Experience', path: 'step-4', schemaKey: 'step4' },
  { id: 'step5', title: 'Portfolio', path: 'step-5', schemaKey: 'step5' },
  { id: 'step6', title: 'Availability', path: 'step-6', schemaKey: 'step6' },
  { id: 'step7', title: 'Terms', path: 'step-7', schemaKey: 'step7' },
];

export const getSchemas = (role: 'venue' | 'supplier') => {
  return role === 'venue' ? venueSchemas : supplierSchemas;
};

export const getConfig = (role: 'venue' | 'supplier') => {
  return role === 'venue' ? venueConfig : supplierConfig;
};

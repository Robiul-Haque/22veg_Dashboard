import { type VenueSchemas, type SupplierSchemas, venueSchemas, supplierSchemas } from '../store/features/auth/authSchemas';

export interface AuthStepConfig<T> {
  id: string;
  title: string;
  path: string;
  schemaKey: keyof T;
}

export const venueConfig: AuthStepConfig<VenueSchemas>[] = [
  { id: 'company', title: 'Company', path: 'company', schemaKey: 'step1' },
  { id: 'accountOwner', title: 'Account owner', path: 'account-owner', schemaKey: 'step2' },
  { id: 'ordersDelivery', title: 'Orders & delivery', path: 'orders-delivery', schemaKey: 'step3' },
  { id: 'finance', title: 'Finance', path: 'finance', schemaKey: 'step4' },
  { id: 'payment', title: 'Payment', path: 'payment', schemaKey: 'step5' },
  { id: 'deliveryTimes', title: 'Delivery Times', path: 'delivery-times', schemaKey: 'step6' },
  { id: 'tradeReferences', title: 'Trade references', path: 'trade-references', schemaKey: 'step7' },
  { id: 'inviteTeam', title: 'Invite team', path: 'invite-team', schemaKey: 'step8' },
  { id: 'finish', title: 'Finish', path: 'finish', schemaKey: 'step9' },
];

export const supplierConfig: AuthStepConfig<SupplierSchemas>[] = [
  { id: 'company', title: 'Company', path: 'company', schemaKey: 'step1' },
  { id: 'accountOwner', title: 'Account owner', path: 'account-owner', schemaKey: 'step2' },
  { id: 'ordersDelivery', title: 'Orders & delivery', path: 'orders-delivery', schemaKey: 'step3' },
  { id: 'finance', title: 'Finance', path: 'finance', schemaKey: 'step4' },
  { id: 'deliveryTimes', title: 'Delivery Times', path: 'delivery-times', schemaKey: 'step5' },
  { id: 'tradeReferences', title: 'Trade references', path: 'trade-references', schemaKey: 'step6' },
  { id: 'inviteTeam', title: 'Invite team', path: 'invite-team', schemaKey: 'step7' },
  { id: 'finish', title: 'Finish', path: 'finish', schemaKey: 'step8' },
];

export const getSchemas = (role: 'venue' | 'supplier') => {
  return role === 'venue' ? venueSchemas : supplierSchemas;
};

export const getConfig = (role: 'venue' | 'supplier') => {
  return role === 'venue' ? venueConfig : supplierConfig;
};

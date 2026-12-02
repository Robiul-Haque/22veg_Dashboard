export interface SubscriptionOffer {
  active: boolean;
  durationDays: number;
  role: 'ALL' | 'VENUE' | 'SUPPLIER';
  startsAt?: string | null;
  endsAt?: string | null;
}

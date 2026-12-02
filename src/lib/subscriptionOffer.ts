export interface TrialEligibilityInput {
  offerActive: boolean;
  durationDays: number;
  role: 'ALL' | 'VENUE' | 'SUPPLIER';
  userRole: 'VENUE' | 'SUPPLIER';
  hasHadPaidOrFreeTrial: boolean;
  activatedAt?: string | null;
  startsAt?: string | null;
  endsAt?: string | null;
  now?: Date;
}

export function isTrialEligible(input: TrialEligibilityInput): boolean {
  if (!input.offerActive || input.hasHadPaidOrFreeTrial) return false;
  if (input.role !== 'ALL' && input.role !== input.userRole) return false;

  const now = input.now ?? new Date();
  if (input.startsAt && now < new Date(input.startsAt)) return false;
  if (input.endsAt && now > new Date(input.endsAt)) return false;

  if (input.activatedAt) {
    const expiry = new Date(input.activatedAt);
    expiry.setUTCDate(expiry.getUTCDate() + Math.max(0, input.durationDays));
    if (now >= expiry) return false;
  }

  return true;
}

export function getTrialExpiry(activatedAt: string, durationDays: number): Date | null {
  const start = new Date(activatedAt);
  if (Number.isNaN(start.getTime())) return null;
  const expiry = new Date(start);
  expiry.setUTCDate(expiry.getUTCDate() + Math.max(0, durationDays));
  return expiry;
}

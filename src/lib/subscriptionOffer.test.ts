import { describe, expect, it } from 'vitest';
import { getTrialExpiry, isTrialEligible } from './subscriptionOffer';

describe('60-day free subscription offer', () => {
  it('allows an eligible venue before expiry', () => {
    expect(isTrialEligible({
      offerActive: true,
      durationDays: 60,
      role: 'ALL',
      userRole: 'VENUE',
      hasHadPaidOrFreeTrial: false,
      now: new Date('2026-01-01T00:00:00Z'),
    })).toBe(true);
  });

  it('rejects accounts that have already used a trial', () => {
    expect(isTrialEligible({
      offerActive: true,
      durationDays: 60,
      role: 'ALL',
      userRole: 'SUPPLIER',
      hasHadPaidOrFreeTrial: true,
    })).toBe(false);
  });

  it('enforces account-type and campaign-date eligibility', () => {
    expect(isTrialEligible({
      offerActive: true,
      durationDays: 60,
      role: 'SUPPLIER',
      userRole: 'VENUE',
      hasHadPaidOrFreeTrial: false,
    })).toBe(false);
    expect(isTrialEligible({
      offerActive: true,
      durationDays: 60,
      role: 'ALL',
      userRole: 'VENUE',
      hasHadPaidOrFreeTrial: false,
      endsAt: '2026-01-01T00:00:00Z',
      now: new Date('2026-01-02T00:00:00Z'),
    })).toBe(false);
  });

  it('expires activation after the configured duration', () => {
    expect(getTrialExpiry('2026-01-01T00:00:00Z', 60)?.toISOString()).toBe('2026-03-02T00:00:00.000Z');
    expect(isTrialEligible({
      offerActive: true,
      durationDays: 60,
      role: 'ALL',
      userRole: 'VENUE',
      hasHadPaidOrFreeTrial: false,
      activatedAt: '2026-01-01T00:00:00Z',
      now: new Date('2026-03-02T00:00:00Z'),
    })).toBe(false);
  });
});

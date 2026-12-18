import { describe, expect, it } from 'vitest';
import { calculatePackPurchase } from './priceHelpers';

describe('calculatePackPurchase', () => {
  it('rounds up to purchasable packs and reports excess weight', () => {
    expect(calculatePackPurchase(2, '2kg', '750g')).toEqual({
      packCount: 6,
      quantityDisplay: '6 × 750g (4.50kg total, 0.50kg excess)',
    });
  });

  it('rejects unknown or incompatible pack sizes and invalid quantities', () => {
    expect(calculatePackPurchase(2, '2 boxes', '1 case')).toBeNull();
    expect(calculatePackPurchase(0, '2kg', '1kg')).toBeNull();
    expect(calculatePackPurchase(1.5, '2kg', '1kg')).toBeNull();
  });
});

// frontend/src/utils/money.test.ts
import { describe, it, expect } from 'vitest';
import { formatMoney } from './money';

describe('formatMoney', () => {
  it('formats cents into a two-decimal dollar string', () => {
    expect(formatMoney(2499)).toBe('$24.99');
    expect(formatMoney(1000)).toBe('$10.00');
  });

  it('handles zero and single-digit cents properly', () => {
    expect(formatMoney(0)).toBe('$0.00');
    expect(formatMoney(5)).toBe('$0.05');
  });
});

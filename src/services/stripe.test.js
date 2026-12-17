import { describe, expect, it } from 'vitest';
import { getStripeTestLink, isTestPaymentLink } from './stripe';

const TEST = 'https://buy.stripe.com/test_abc123';
const LIVE = 'https://buy.stripe.com/abc123';

describe('Stripe (mode test uniquement)', () => {
  it('accepte un lien de test', () => {
    expect(isTestPaymentLink(TEST)).toBe(true);
  });
  it('refuse un lien live ou une autre URL', () => {
    expect(isTestPaymentLink(LIVE)).toBe(false);
    expect(isTestPaymentLink('https://evil.com/test_abc')).toBe(false);
    expect(isTestPaymentLink(undefined)).toBe(false);
  });
  it('renvoie le lien en dev', () => {
    expect(getStripeTestLink(TEST, false)).toBe(TEST);
  });
  it('est désactivé en production, même avec un lien de test', () => {
    expect(getStripeTestLink(TEST, true)).toBeNull();
  });
});

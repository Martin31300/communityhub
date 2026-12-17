import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

describe('StripeTestButton', () => {
  it('reste invisible sans lien de test', async () => {
    vi.stubEnv('VITE_STRIPE_PAYMENT_LINK', '');
    vi.resetModules();
    const { default: Btn } = await import('./StripeTestButton');
    const { container } = render(<Btn />);
    expect(container).toBeEmptyDOMElement();
  });
  it('affiche le bouton avec un lien de test (dev)', async () => {
    vi.stubEnv('VITE_STRIPE_PAYMENT_LINK', 'https://buy.stripe.com/test_abc123');
    vi.resetModules();
    const { default: Btn } = await import('./StripeTestButton');
    render(<Btn />);
    expect(screen.getByText(/payer avec stripe/i)).toHaveAttribute('href', 'https://buy.stripe.com/test_abc123');
  });
});

// Monétisation Stripe : MODE TEST UNIQUEMENT (phase de développement).
// Jamais activé en production : le build de prod désactive ce module.
// On utilise un Payment Link Stripe créé en mode test (lien en buy.stripe.com/test_...).

const link = import.meta.env.VITE_STRIPE_PAYMENT_LINK;

// Un lien est accepté seulement s'il vient de Stripe ET qu'il est en mode test
export function isTestPaymentLink(url) {
  return typeof url === 'string' && /^https:\/\/buy\.stripe\.com\/test_[\w-]+/.test(url);
}

// Retourne le lien de paiement test, ou null si l'outil doit rester désactivé
export function getStripeTestLink(url = link, prod = import.meta.env.PROD) {
  if (prod) return null;
  return isTestPaymentLink(url) ? url : null;
}

import { Alert, Button } from 'react-bootstrap';
import { getStripeTestLink } from '../../services/stripe';

// Bouton de paiement Stripe en mode test (dev uniquement, invisible en prod)
export default function StripeTestButton({ label = 'Payer avec Stripe (mode test)' }) {
  const link = getStripeTestLink();
  if (!link) return null;
  return (
    <Alert variant="warning" className="mt-3 mb-0">
      <p className="mb-2">
        Mode test Stripe : utilisez la carte <code>4242 4242 4242 4242</code>, une date future et un CVC au hasard.
      </p>
      <Button as="a" href={link} target="_blank" rel="noreferrer" variant="dark">{label}</Button>
    </Alert>
  );
}

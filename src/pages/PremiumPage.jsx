import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Alert, Button, Card } from 'react-bootstrap';
import Field from '../components/common/Field';
import StripeTestButton from '../components/common/StripeTestButton';
import { payPremium } from '../features/payments/paymentsSlice';
import { fetchProfile } from '../features/auth/authSlice';

export default function PremiumPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((s) => s.auth.user);
  const { loading, error } = useSelector((s) => s.payments);
  const { register, handleSubmit, formState: { errors } } = useForm();
  const required = { required: 'Champ requis' };

  if (user.is_premium) {
    return (
      <>
        <Alert variant="success">Vous êtes déjà membre premium.</Alert>
        <StripeTestButton />
      </>
    );
  }

  const onSubmit = async () => {
    // Paiement simulé : les données de carte restent dans le formulaire
    const res = await dispatch(payPremium());
    if (res.meta.requestStatus === 'fulfilled') {
      await dispatch(fetchProfile());
      navigate('/dashboard');
    }
  };

  return (
    <Card className="mx-auto" style={{ maxWidth: 460 }}>
      <Card.Body>
        <h3>Passe premium ⭐</h3>
        <Alert variant="info">Paiement Stripe simulé : aucune vraie carte n'est débitée.</Alert>
        {error && <Alert variant="danger">{error}</Alert>}
        <form onSubmit={handleSubmit(onSubmit)}>
          <Field label="Titulaire de la carte" name="holder" register={register} errors={errors} rules={required} />
          <Field label="Numéro de carte" name="card" placeholder="4242 4242 4242 4242" register={register} errors={errors}
            rules={{ ...required, pattern: { value: /^[\d ]{16,19}$/, message: '16 chiffres' } }} />
          <Field label="Expiration" name="expiry" placeholder="MM/AA" register={register} errors={errors}
            rules={{ ...required, pattern: { value: /^\d{2}\/\d{2}$/, message: 'Format MM/AA' } }} />
          <Field label="CVC" name="cvc" register={register} errors={errors}
            rules={{ ...required, pattern: { value: /^\d{3}$/, message: '3 chiffres' } }} />
          <Button type="submit" disabled={loading}>Payer</Button>
        </form>
        <StripeTestButton />
      </Card.Body>
    </Card>
  );
}

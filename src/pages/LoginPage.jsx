import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Alert, Button, Card } from 'react-bootstrap';
import Field from '../components/common/Field';
import { login, clearError } from '../features/auth/authSlice';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, loading, error } = useSelector((s) => s.auth);
  const { register, handleSubmit, formState: { errors } } = useForm();

  useEffect(() => { dispatch(clearError()); }, [dispatch]);
  useEffect(() => { if (token) navigate('/dashboard'); }, [token, navigate]);

  return (
    <Card className="mx-auto" style={{ maxWidth: 420 }}>
      <Card.Body>
        <Card.Title>Connexion</Card.Title>
        {error && <Alert variant="danger">{error}</Alert>}
        <form onSubmit={handleSubmit((data) => dispatch(login(data)))}>
          <Field label="Pseudo ou email" name="identifier" register={register} errors={errors}
            rules={{ required: 'Champ requis' }} />
          <Field label="Mot de passe" name="password" type="password" register={register} errors={errors}
            rules={{ required: 'Champ requis' }} />
          <Button type="submit" disabled={loading}>Se connecter</Button>
        </form>
      </Card.Body>
    </Card>
  );
}

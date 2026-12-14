import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Alert, Button, Card, Col, Row } from 'react-bootstrap';
import Field from '../components/common/Field';
import { register as registerUser } from '../features/auth/authSlice';

export default function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((s) => s.auth);
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: { status: '1' } });
  const required = { required: 'Champ requis' };

  const onSubmit = async (data) => {
    // FormData car l'avatar est un fichier
    const fd = new FormData();
    Object.entries(data).forEach(([k, v]) => {
      if (k === 'avatar') { if (v?.[0]) fd.append('avatar', v[0]); }
      else if (v !== '') fd.append(k, v);
    });
    const res = await dispatch(registerUser(fd));
    if (res.meta.requestStatus === 'fulfilled') navigate('/login');
  };

  return (
    <Card className="mx-auto" style={{ maxWidth: 720 }}>
      <Card.Body>
        <Card.Title>Inscription</Card.Title>
        {error && <Alert variant="danger">{error}</Alert>}
        <form onSubmit={handleSubmit(onSubmit)}>
          <Row>
            <Col md={6}><Field label="Prénom" name="first_name" register={register} errors={errors} rules={required} /></Col>
            <Col md={6}><Field label="Nom" name="last_name" register={register} errors={errors} rules={required} /></Col>
            <Col md={6}><Field label="Pseudo" name="username" register={register} errors={errors} rules={required} /></Col>
            <Col md={6}>
              <Field label="Email" name="email" type="email" register={register} errors={errors}
                rules={{ ...required, pattern: { value: /^\S+@\S+\.\S+$/, message: 'Email invalide' } }} />
            </Col>
            <Col md={6}>
              <Field label="Mot de passe" name="password" type="password" register={register} errors={errors}
                rules={{ ...required, minLength: { value: 8, message: '8 caractères minimum' } }} />
            </Col>
            <Col md={6}><Field label="Date de naissance" name="birth_date" type="date" register={register} errors={errors} rules={required} /></Col>
            <Col md={12}><Field label="Adresse" name="address" register={register} errors={errors} rules={required} /></Col>
            <Col md={4}>
              <Field label="Code postal" name="zip_code" register={register} errors={errors}
                rules={{ ...required, pattern: { value: /^\d{5}$/, message: '5 chiffres' } }} />
            </Col>
            <Col md={8}><Field label="Ville" name="city" register={register} errors={errors} rules={required} /></Col>
            <Col md={6}><Field label="Téléphone (optionnel)" name="phone" register={register} errors={errors} /></Col>
            <Col md={6}><Field label="Avatar" name="avatar" type="file" accept="image/*" register={register} errors={errors} /></Col>
            <Col md={6}>
              <Field label="Statut" name="status" as="select" register={register} errors={errors}>
                <option value="1">Utilisateur</option>
                <option value="2">Organisateur</option>
              </Field>
            </Col>
          </Row>
          <Button type="submit" disabled={loading}>Créer mon compte</Button>
        </form>
      </Card.Body>
    </Card>
  );
}

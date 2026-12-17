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
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: { user_status_id: "1" } });
  const required = { required: 'Champ requis' };

  const onSubmit = async (data) => {
    // L'API n'accepte que du JSON : on retire les champs vides et on convertit le statut en nombre
    const body = Object.fromEntries(Object.entries(data).filter(([, v]) => v !== ''));
    body.user_status_id = Number(body.user_status_id);
    const res = await dispatch(registerUser(body));
    if (res.meta.requestStatus === 'fulfilled') navigate('/login');
  };

  return (
    <Card className="mx-auto" style={{ maxWidth: 720 }}>
      <Card.Body>
        <h3>Rejoins la communauté 🚀</h3>
        {error && <Alert variant="danger">{error}</Alert>}
        <form onSubmit={handleSubmit(onSubmit)}>
          <Row>
            <Col md={6}><Field label="Prénom" name="firstname" register={register} errors={errors} rules={required} /></Col>
            <Col md={6}><Field label="Nom" name="lastname" register={register} errors={errors} rules={required} /></Col>
            <Col md={6}><Field label="Pseudo" name="pseudo" register={register} errors={errors}
                rules={{ ...required, minLength: { value: 3, message: '3 caractères minimum' } }} /></Col>
            <Col md={6}>
              <Field label="Email" name="email" type="email" register={register} errors={errors}
                rules={{ ...required, pattern: { value: /^\S+@\S+\.\S+$/, message: 'Email invalide' } }} />
            </Col>
            <Col md={6}>
              <Field label="Mot de passe" name="password" type="password" register={register} errors={errors}
                rules={{ ...required, minLength: { value: 8, message: '8 caractères minimum' } }} />
            </Col>
            <Col md={6}><Field label="Date de naissance" name="birthdate" type="date" register={register} errors={errors} rules={required} /></Col>
            <Col md={12}><Field label="Adresse" name="address" register={register} errors={errors} rules={required} /></Col>
            <Col md={4}>
              <Field label="Code postal" name="postal_code" register={register} errors={errors}
                rules={{ ...required, pattern: { value: /^\d{5}$/, message: '5 chiffres' } }} />
            </Col>
            <Col md={8}><Field label="Ville" name="city" register={register} errors={errors} rules={required} /></Col>
            <Col md={6}><Field label="Téléphone (optionnel)" name="phone" register={register} errors={errors}
                rules={{ pattern: { value: /^[0-9 +().-]{8,15}$/, message: 'Numéro invalide' } }} /></Col>
            <Col md={6}><Field label="Avatar (URL de l'image, optionnel)" name="avatar" register={register} errors={errors}
                rules={{ pattern: { value: /^(https?:\/\/\S+)?$/, message: 'URL invalide (http…)' } }} /></Col>
            <Col md={6}>
              <Field label="Statut" name="user_status_id" as="select" register={register} errors={errors}>
                <option value="1">Utilisateur</option>
                <option value="2">Organisateur</option>
              </Field>
            </Col>
          </Row>
          <Button type="submit" disabled={loading}>{loading ? 'Création…' : 'Créer mon compte'}</Button>
        </form>
      </Card.Body>
    </Card>
  );
}

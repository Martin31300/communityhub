import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Alert, Button, Card } from 'react-bootstrap';
import Field from '../components/common/Field';
import { api, EP } from '../services/api';

export default function ContactPage() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
  const [status, setStatus] = useState(null); // { ok, text }
  const required = { required: 'Champ requis' };

  const onSubmit = async (data) => {
    try {
      await api(EP.contactForm, { method: 'POST', body: data });
      setStatus({ ok: true, text: 'Message envoyé, merci !' });
      reset();
    } catch (e) {
      setStatus({ ok: false, text: e.message });
    }
  };

  return (
    <Card className="mx-auto" style={{ maxWidth: 560 }}>
      <Card.Body>
        <h3>Une question ? Écris-nous ✉️</h3>
        {status && <Alert variant={status.ok ? 'success' : 'danger'}>{status.text}</Alert>}
        <form onSubmit={handleSubmit(onSubmit)}>
          <Field label="Nom & prénom" name="name" register={register} errors={errors} rules={required} />
          <Field label="Sujet" name="subject" register={register} errors={errors} rules={required} />
          <Field label="Message" name="message" as="textarea" rows={5} register={register} errors={errors}
            rules={{ ...required, minLength: { value: 10, message: '10 caractères minimum' } }} />
          <Button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Envoi…' : 'Envoyer'}</Button>
        </form>
      </Card.Body>
    </Card>
  );
}

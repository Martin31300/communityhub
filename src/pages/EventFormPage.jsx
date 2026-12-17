import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Alert, Button, Card } from 'react-bootstrap';
import Field from '../components/common/Field';
import { addEvent, fetchCategories } from '../features/events/eventsSlice';
import { toast } from '../components/common/toast';

export default function EventFormPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const categories = useSelector((s) => s.events.categories);
  useEffect(() => { dispatch(fetchCategories()); }, [dispatch]);
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm({ defaultValues: { mode: 'onsite', pricing: 'free' } });
  const required = { required: 'Champ requis' };
  const paid = watch('pricing') === 'paid';
  const start = watch('start_date');

  const onSubmit = async (d) => {
    setError(null);
    const body = {
      name: d.name,
      event_category_id: Number(d.event_category_id),
      event_type: d.mode === 'online' ? 'distanciel' : 'presentiel',
      price_type: paid ? 'payant' : 'gratuit',
      price: paid ? Number(d.price) : 0,
      max_participants: Number(d.max_participants),
      start_date: d.start_date,
      end_date: d.end_date,
      image: d.image || null,
      introduction: d.introduction,
    };
    const res = await dispatch(addEvent(body));
    if (res.meta.requestStatus === 'fulfilled') { toast('Événement publié !'); navigate('/events'); }
    else setError(res.payload);
  };

  return (
    <Card style={{ maxWidth: 640 }} className="mx-auto">
      <Card.Body>
        <Card.Title>Proposer un événement</Card.Title>
        {error && <Alert variant="danger">{error}</Alert>}
        <form onSubmit={handleSubmit(onSubmit)}>
          <Field label="Nom" name="name" register={register} errors={errors} rules={required} />
          <Field label="Catégorie" name="event_category_id" as="select" register={register} errors={errors} rules={required}>
            <option value="">Choisir…</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name ?? c.title}</option>)}
          </Field>
          {categories.length === 0 && <Alert variant="warning">Aucune catégorie : un admin doit en créer (/admin/categories).</Alert>}
          <Field label="Format" name="mode" as="select" register={register} errors={errors}>
            <option value="onsite">Présentiel</option>
            <option value="online">Distanciel</option>
          </Field>
          <Field label="Tarif" name="pricing" as="select" register={register} errors={errors}>
            <option value="free">Gratuit</option>
            <option value="paid">Payant</option>
          </Field>
          {paid && (
            <Field label="Prix (€)" name="price" type="number" step="0.01" register={register} errors={errors}
              rules={{ ...required, min: { value: 0.01, message: 'Prix positif' } }} />
          )}
          <Field label="Nombre maximum de participants" name="max_participants" type="number" register={register} errors={errors}
            rules={{ ...required, min: { value: 1, message: 'Au moins 1' }, validate: (v) => Number.isInteger(Number(v)) || 'Nombre entier' }} />
          <Field label="Date de début" name="start_date" type="date" register={register} errors={errors}
            rules={{ ...required, validate: (v) => v >= new Date().toISOString().slice(0, 10) || 'La date ne peut pas être dans le passé' }} />
          <Field label="Date de fin" name="end_date" type="date" register={register} errors={errors}
            rules={{ ...required, validate: (v) => v !== start ? (v > start || 'La fin doit être après le début') : 'La fin ne peut pas être le même jour que le début' }} />
          <Field label="Image (URL, optionnel)" name="image" register={register} errors={errors} />
          <Field label="Introduction" name="introduction" as="textarea" rows={4} register={register} errors={errors} rules={required} />
          <Button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Publication…' : 'Publier'}</Button>
        </form>
      </Card.Body>
    </Card>
  );
}

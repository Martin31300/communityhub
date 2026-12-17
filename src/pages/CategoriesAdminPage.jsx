import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Button, Card, ListGroup } from 'react-bootstrap';
import Field from '../components/common/Field';
import { toast } from '../components/common/toast';
import { addCategory, fetchCategories } from '../features/events/eventsSlice';

// Création des catégories d'événements (réservé à l'admin : l'API refuse sinon)
export default function CategoriesAdminPage() {
  const dispatch = useDispatch();
  const categories = useSelector((s) => s.events.categories);
  const [error, setError] = useState(null);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => { dispatch(fetchCategories()); }, [dispatch]);

  const onSubmit = async (d) => {
    setError(null);
    const res = await dispatch(addCategory({ name: d.name }));
    if (res.meta.requestStatus === 'fulfilled') { reset(); dispatch(fetchCategories()); toast('Catégorie créée'); }
    else setError(res.payload);
  };

  return (
    <Card style={{ maxWidth: 520 }} className="mx-auto">
      <Card.Body>
        <Card.Title>Catégories</Card.Title>
        {error && (
          <Alert variant="danger">
            {String(error).includes('administrateur') ? '🔒 Cette page est réservée aux administrateurs.' : error}
          </Alert>
        )}
        <form onSubmit={handleSubmit(onSubmit)}>
          <Field label="Nouvelle catégorie" name="name" register={register} errors={errors} rules={{ required: 'Champ requis' }} />
          <Button type="submit" className="mb-3">Créer</Button>
        </form>
        <ListGroup>
          {categories.length === 0 && <ListGroup.Item className="text-muted">Aucune catégorie.</ListGroup.Item>}
          {categories.map((c) => <ListGroup.Item key={c.id}>{c.name ?? c.title}</ListGroup.Item>)}
        </ListGroup>
      </Card.Body>
    </Card>
  );
}

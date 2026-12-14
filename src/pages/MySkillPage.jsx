import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Button, Card, Col, Row } from 'react-bootstrap';
import Field from '../components/common/Field';
import SkillCard from '../components/skills/SkillCard';
import { addSkill, fetchMySkills } from '../features/skills/skillsSlice';

export default function MySkillPage() {
  const dispatch = useDispatch();
  const { items: allSkills, error } = useSelector((s) => s.skills);
  const user = useSelector((s) => s.auth.user);
  // L'API renvoie les compétences de tout le monde : on garde les miennes
  const items = allSkills.filter((sk) => sk.user_id === user.id);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const required = { required: 'Champ requis' };

  useEffect(() => { dispatch(fetchMySkills()); }, [dispatch]);

  const onSubmit = async (data) => {
    const res = await dispatch(addSkill({ ...data, daily_price: Number(data.daily_price) }));
    if (res.meta.requestStatus === 'fulfilled') {
      reset();
      dispatch(fetchMySkills()); // on recharge la liste depuis l'API
    }
  };

  return (
    <Row>
      <Col md={5}>
        <Card className="mb-4">
          <Card.Body>
            <Card.Title>Ajouter une compétence</Card.Title>
            {error && <Alert variant="danger">{error}</Alert>}
            <form onSubmit={handleSubmit(onSubmit)}>
              <Field label="Titre" name="title" register={register} errors={errors} rules={required} />
              <Field label="Description" name="description" as="textarea" rows={3} register={register} errors={errors} rules={required} />
              <Field label="Prix journalier (€)" name="daily_price" type="number" step="0.01" register={register} errors={errors}
                rules={{ ...required, min: { value: 0, message: 'Prix positif' } }} />
              <Button type="submit">Ajouter</Button>
            </form>
          </Card.Body>
        </Card>
      </Col>
      <Col md={7}>
        <h4>Mes compétences</h4>
        {items.length === 0 && <p className="text-muted">Aucune compétence pour le moment.</p>}
        {items.map((s) => <SkillCard key={s.id} skill={s} />)}
      </Col>
    </Row>
  );
}

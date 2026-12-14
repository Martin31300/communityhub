import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Badge, Button, Card, Col, ListGroup, Row } from 'react-bootstrap';
import Field from '../components/common/Field';
import { addContact, answerContact, fetchContacts } from '../features/contacts/contactsSlice';
import { sendMessage } from '../features/messages/messagesSlice';

// Forme renvoyée par l'API : { id, requester_id, receiver_id, status, requester_pseudo, receiver_pseudo }
export default function ContactsPage() {
  const dispatch = useDispatch();
  const { items: raw, error, info } = useSelector((s) => s.contacts);
  const me = useSelector((s) => s.auth.user);
  // On calcule le sens de la demande et l'autre personne par rapport à moi
  const items = raw.map((c) => {
    const received = c.receiver_id === me.id;
    return {
      ...c,
      direction: received ? 'received' : 'sent',
      user: received
        ? { id: c.requester_id, pseudo: c.requester_pseudo }
        : { id: c.receiver_id, pseudo: c.receiver_pseudo },
    };
  });
  const msg = useSelector((s) => s.messages);
  const [selected, setSelected] = useState(null);

  const add = useForm();
  const message = useForm();

  useEffect(() => { dispatch(fetchContacts()); }, [dispatch]);

  const pending = items.filter((c) => c.status === 'pending' && c.direction === 'received');
  const accepted = items.filter((c) => c.status === 'accepted');

  const answer = async (id, status) => {
    await dispatch(answerContact({ id, status }));
    dispatch(fetchContacts());
  };

  const onAdd = async ({ pseudo }) => {
    const res = await dispatch(addContact(pseudo));
    if (res.meta.requestStatus === 'fulfilled') { add.reset(); dispatch(fetchContacts()); }
  };

  const onSend = async ({ content }) => {
    const res = await dispatch(sendMessage({ receiver_id: selected.user.id, message: content }));
    if (res.meta.requestStatus === 'fulfilled') message.reset();
  };

  return (
    <Row>
      <Col md={5}>
        <Card className="mb-4">
          <Card.Body>
            <Card.Title>Ajouter un contact</Card.Title>
            {error && <Alert variant="danger">{error}</Alert>}
            {info && <Alert variant="success">{info}</Alert>}
            <form onSubmit={add.handleSubmit(onAdd)}>
              <Field label="Pseudo de l'utilisateur" name="pseudo" register={add.register} errors={add.formState.errors}
                rules={{ required: 'Champ requis' }} />
              <Button type="submit">Envoyer la demande</Button>
            </form>
          </Card.Body>
        </Card>

        {pending.length > 0 && (
          <Card className="mb-4">
            <Card.Header>Demandes reçues</Card.Header>
            <ListGroup variant="flush">
              {pending.map((c) => (
                <ListGroup.Item key={c.id} className="d-flex justify-content-between align-items-center">
                  {c.user.pseudo}
                  <span>
                    <Button size="sm" variant="success" className="me-1" onClick={() => answer(c.id, 'accepted')}>Accepter</Button>
                    <Button size="sm" variant="outline-danger" onClick={() => answer(c.id, 'refused')}>Refuser</Button>
                  </span>
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Card>
        )}
      </Col>

      <Col md={7}>
        <h4>Mes contacts</h4>
        {accepted.length === 0 && <p className="text-muted">Aucun contact validé pour le moment.</p>}
        <ListGroup className="mb-3">
          {accepted.map((c) => (
            <ListGroup.Item key={c.id} action active={selected?.id === c.id} onClick={() => setSelected(c)}>
              {c.user.pseudo}
            </ListGroup.Item>
          ))}
          {items.filter((c) => c.status === 'pending' && c.direction === 'sent').map((c) => (
            <ListGroup.Item key={c.id} disabled>
              {c.user.pseudo} <Badge bg="secondary">en attente</Badge>
            </ListGroup.Item>
          ))}
        </ListGroup>

        {selected && (
          <Card>
            <Card.Body>
              <Card.Title>Message à {selected.user.pseudo}</Card.Title>
              {msg.error && <Alert variant="danger">{msg.error}</Alert>}
              {msg.info && <Alert variant="success">{msg.info}</Alert>}
              <form onSubmit={message.handleSubmit(onSend)}>
                <Field label="Message" name="content" as="textarea" rows={3} register={message.register}
                  errors={message.formState.errors} rules={{ required: 'Champ requis' }} />
                <Button type="submit">Envoyer</Button>
              </form>
            </Card.Body>
          </Card>
        )}
      </Col>
    </Row>
  );
}

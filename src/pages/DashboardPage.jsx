import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Badge, Button, Card, Col, ListGroup, Row } from 'react-bootstrap';
import { eventInfo } from '../components/events/eventInfo';
import { getRegisteredIds } from '../services/registrations';
import { fetchEvents, likeOrganizer } from '../features/events/eventsSlice';

// Liste d'événements avec un bouton optionnel (ex. "J'aime" l'organisateur)
function EventList({ title, events, empty, action }) {
  return (
    <Card className="mb-3">
      <Card.Header>{title}</Card.Header>
      <ListGroup variant="flush">
        {events.length === 0 && <ListGroup.Item className="text-muted">{empty}</ListGroup.Item>}
        {events.map((ev) => (
          <ListGroup.Item key={ev.id} className="d-flex justify-content-between align-items-center">
            <Link to={`/events/${ev.id}`}>{eventInfo(ev).name}</Link>
            {action?.(ev)}
          </ListGroup.Item>
        ))}
      </ListGroup>
    </Card>
  );
}

export default function DashboardPage() {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.auth.user);
  const events = useSelector((s) => s.events.items);
  const [msg, setMsg] = useState(null);

  useEffect(() => { if (user.is_premium) dispatch(fetchEvents()); }, [dispatch, user.is_premium]);

  // Mes événements = ceux que j'organise ; mes inscriptions = ceux où je suis inscrit
  const isMine = (ev) => String(eventInfo(ev).organizerId) === String(user.id);
  const myIds = getRegisteredIds(user.id);
  const isRegistered = (ev) => myIds.includes(Number(ev.id)) || !!Number(ev.is_registered ?? 0)
    || (ev.registrations ?? []).some((r) => String(r.user_id ?? r.id) === String(user.id));
  const now = new Date();
  const isPast = (ev) => (eventInfo(ev).end ?? now) < now;
  const mine = events.filter(isMine);
  const regs = events.filter(isRegistered);

  // Chiffres calculés côté front à partir des inscriptions (10 % de taxe du site)
  const revenue = mine.reduce((sum, ev) => {
    const e = eventInfo(ev);
    return sum + (e.paid ? e.price * e.count * 0.9 : 0);
  }, 0);
  const participants = mine.reduce((sum, ev) => sum + eventInfo(ev).count, 0);

  const like = async (ev) => {
    const res = await dispatch(likeOrganizer({ user_id: eventInfo(ev).organizerId }));
    setMsg(res.meta.requestStatus === 'fulfilled' ? 'Merci pour ton vote !' : res.payload);
  };

  return (
    <>
      <div className="ch-page-head"><div><h2>Mon dashboard</h2><p>Ton profil, tes événements et tes chiffres.</p></div></div>
      <Card className="mb-4">
        <Card.Body>
          <Card.Title>
            {user.firstname} {user.lastname}{' '}
            {user.is_premium && <Badge bg="warning" text="dark">Premium</Badge>}
          </Card.Title>
          <ListGroup variant="flush" className="mb-3">
            <ListGroup.Item>Pseudo : {user.pseudo}</ListGroup.Item>
            <ListGroup.Item>Email : {user.email}</ListGroup.Item>
            <ListGroup.Item>Né(e) le : {user.birthdate}</ListGroup.Item>
            <ListGroup.Item>Adresse : {user.address}, {user.postal_code} {user.city}</ListGroup.Item>
            {user.phone && <ListGroup.Item>Téléphone : {user.phone}</ListGroup.Item>}
            <ListGroup.Item>Statut : {Number(user.user_status_id) === 2 ? 'Organisateur' : 'Utilisateur'}</ListGroup.Item>
          </ListGroup>
          {!user.is_premium && <Button as={Link} to="/premium">Passer premium</Button>}
        </Card.Body>
      </Card>

      {user.is_premium && (
        <div className="d-flex gap-2">
          <Button as={Link} to="/skills" variant="outline-primary">Mes compétences</Button>
          <Button as={Link} to="/contacts" variant="outline-primary">Mes contacts</Button>
          <Button as={Link} to="/messages" variant="outline-primary">Mes messages</Button>
        </div>
      )}

      {user.is_premium && (
        <>
          {msg && <Alert variant="info" className="mt-3" dismissible onClose={() => setMsg(null)}>{msg}</Alert>}

          <Card className="my-4">
            <Card.Body>
              <Card.Title>Mes statistiques</Card.Title>
              <Row className="text-center mb-3">
                <Col><div className="ch-stat"><div className="num">{mine.length}</div><small>événements</small></div></Col>
                <Col><div className="ch-stat"><div className="num">{participants}</div><small>inscrits</small></div></Col>
                <Col><div className="ch-stat"><div className="num">{revenue.toFixed(2)} €</div><small>générés (après taxe 10 %)</small></div></Col>
              </Row>
              <Button variant="outline-success" disabled={revenue <= 0}
                onClick={() => setMsg('Demande de paiement envoyée (simulée).')}>
                Demander le paiement
              </Button>
            </Card.Body>
          </Card>

          <Row>
            <Col md={6}>
              <h5>Mes inscriptions</h5>
              <EventList title="En cours" events={regs.filter((e) => !isPast(e))} empty="Aucune inscription en cours." />
              <EventList title="Passées" events={regs.filter(isPast)} empty="Aucune inscription passée."
                action={(ev) => <Button size="sm" variant="outline-primary" onClick={() => like(ev)}>👍 J'aime l'organisateur</Button>} />
            </Col>
            <Col md={6}>
              <h5>Mes événements</h5>
              <EventList title="En cours" events={mine.filter((e) => !isPast(e))} empty="Aucun événement en cours." />
              <EventList title="Passés" events={mine.filter(isPast)} empty="Aucun événement passé." />
            </Col>
          </Row>
        </>
      )}
    </>
  );
}

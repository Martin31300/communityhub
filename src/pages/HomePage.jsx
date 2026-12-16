import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Col, Row } from 'react-bootstrap';
import EventCard from '../components/events/EventCard';
import { fetchEvents } from '../features/events/eventsSlice';

const FEATURES = [
  { icon: '🎟️', title: 'Des événements', text: 'Propose ou rejoins des événements en présentiel ou à distance, gratuits ou payants.' },
  { icon: '🛠️', title: 'Tes compétences', text: 'Mets en avant ce que tu sais faire et fixe ton prix journalier.' },
  { icon: '🤝', title: 'Ton réseau', text: 'Ajoute des contacts, échange des messages et fais grandir ta communauté.' },
];

export default function HomePage() {
  const dispatch = useDispatch();
  const token = useSelector((s) => s.auth.token);
  const events = useSelector((s) => s.events.items);

  useEffect(() => { dispatch(fetchEvents()); }, [dispatch]);

  return (
    <>
      <section className="ch-hero">
        <span className="ch-pill">✨ La plateforme de ta communauté</span>
        <h1>Rassemble, partage,<br />fais grandir ton réseau.</h1>
        <p className="lead">
          Crée des événements, propose tes compétences, échange avec les autres membres et développe ton réseau, au même endroit.
        </p>
        <div className="d-flex gap-2 justify-content-center flex-wrap">
          {token ? (
            <Button as={Link} to="/events" variant="light" size="lg">Voir les événements</Button>
          ) : (
            <>
              <Button as={Link} to="/register" variant="light" size="lg">Créer mon compte</Button>
              <Button as={Link} to="/events" variant="outline-light" size="lg">Explorer</Button>
            </>
          )}
        </div>
      </section>

      <h2 className="ch-section-title">Tout pour ta communauté</h2>
      <Row className="g-4">
        {FEATURES.map((f) => (
          <Col md={4} key={f.title}>
            <div className="card ch-feature">
              <div className="ch-icon">{f.icon}</div>
              <h5>{f.title}</h5>
              <p className="text-muted mb-0">{f.text}</p>
            </div>
          </Col>
        ))}
      </Row>

      {events.length > 0 && (
        <>
          <h2 className="ch-section-title">Prochains événements</h2>
          <Row className="g-4">
            {events.slice(0, 3).map((ev) => <Col md={4} key={ev.id}><EventCard event={ev} /></Col>)}
          </Row>
          <div className="text-center mt-4">
            <Button as={Link} to="/events" variant="outline-primary">Tout voir →</Button>
          </div>
        </>
      )}
    </>
  );
}

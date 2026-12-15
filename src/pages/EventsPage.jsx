import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Col, Form, Row, Spinner } from 'react-bootstrap';
import EventCard from '../components/events/EventCard';
import { eventInfo } from '../components/events/eventInfo';
import { fetchEvents } from '../features/events/eventsSlice';

export default function EventsPage() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((s) => s.events);
  const [f, setF] = useState({ q: '', mode: '', price: '' });

  useEffect(() => { dispatch(fetchEvents()); }, [dispatch]);

  // Filtres : texte, distanciel/présentiel, gratuit/payant
  const list = items.filter((ev) => {
    const e = eventInfo(ev);
    if (f.q && !`${e.name} ${e.intro}`.toLowerCase().includes(f.q.toLowerCase())) return false;
    if (f.mode === 'online' && !e.online) return false;
    if (f.mode === 'onsite' && e.online) return false;
    if (f.price === 'free' && e.paid) return false;
    if (f.price === 'paid' && !e.paid) return false;
    return true;
  });

  return (
    <>
      <h2 className="mb-3">Événements</h2>
      <Row className="g-2 mb-4">
        <Col md={6}><Form.Control placeholder="Rechercher…" value={f.q} onChange={(e) => setF({ ...f, q: e.target.value })} /></Col>
        <Col md={3}>
          <Form.Select value={f.mode} onChange={(e) => setF({ ...f, mode: e.target.value })}>
            <option value="">Distanciel + présentiel</option>
            <option value="online">Distanciel</option>
            <option value="onsite">Présentiel</option>
          </Form.Select>
        </Col>
        <Col md={3}>
          <Form.Select value={f.price} onChange={(e) => setF({ ...f, price: e.target.value })}>
            <option value="">Gratuit + payant</option>
            <option value="free">Gratuit</option>
            <option value="paid">Payant</option>
          </Form.Select>
        </Col>
      </Row>
      {loading && <Spinner />}
      {error && <Alert variant="danger">{error}</Alert>}
      {!loading && list.length === 0 && <p className="text-muted">Aucun événement.</p>}
      <Row className="g-3">
        {list.map((ev) => <Col md={4} key={ev.id}><EventCard event={ev} /></Col>)}
      </Row>
    </>
  );
}

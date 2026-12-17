import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Badge, Button, Card, Form, ListGroup, Modal, Spinner } from 'react-bootstrap';
import { eventInfo } from '../components/events/eventInfo';
import { coverEmoji, coverStyle } from '../components/events/eventCover';
import { toast } from '../components/common/toast';
import { getRegisteredIds, markRegistered } from '../services/registrations';
import { fetchEvent, postEventMessage, registerToEvent } from '../features/events/eventsSlice';

const FEE = 0.1; // taxe du site : 10 %

export default function EventDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { current: ev, loading, error } = useSelector((s) => s.events);
  const user = useSelector((s) => s.auth.user);
  const [info, setInfo] = useState(null);
  const [err, setErr] = useState(null);
  const [showPay, setShowPay] = useState(false);
  const [justRegistered, setJustRegistered] = useState(false);
  const [hidden, setHidden] = useState([]); // messages masqués en attente de l'admin
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => { dispatch(fetchEvent(id)); }, [dispatch, id]);

  if (loading && !ev) return <Spinner />;
  if (!ev || String(ev.id) !== String(id)) return error ? <Alert variant="danger">{error}</Alert> : null;

  const e = eventInfo(ev);
  const registered = justRegistered || (user && getRegisteredIds(user.id).includes(Number(id)));
  const isOrganizer = user && String(e.organizerId) === String(user.id);
  const messages = (ev.messages ?? []).filter((m) => !hidden.includes(m.id) && !Number(m.is_pending_deletion ?? 0));
  const reload = () => dispatch(fetchEvent(id));

  const subscribe = async () => {
    setErr(null);
    // Valeur de payment_method inconnue : on essaie les plus probables jusqu'à acceptation
    const tries = e.paid
      ? ['stripe', 'card', 'simulated', 'credit_card', 'paypal']
      : ['free', 'none', 'gratuit', 'stripe', 'card'];
    let res;
    for (const pm of tries) {
      res = await dispatch(registerToEvent({ event_id: Number(id), payment_method: pm, simulated: true }));
      if (res.meta.requestStatus === 'fulfilled' || !String(res.payload).includes('payment_method')) break;
    }
    setShowPay(false);
    if (res.meta.requestStatus === 'fulfilled') { toast('Inscription enregistrée !'); setInfo('Inscription enregistrée !'); markRegistered(user.id, id); setJustRegistered(true); reload(); }
    else if (String(res.payload).includes('déjà inscrit')) { setInfo('Tu es déjà inscrit à cet événement.'); markRegistered(user.id, id); setJustRegistered(true); }
    else setErr(res.payload);
  };

  const send = async (d) => {
    setErr(null);
    const res = await dispatch(postEventMessage({ event_id: Number(id), message: d.message }));
    if (res.meta.requestStatus === 'fulfilled') { reset(); reload(); toast('Message publié'); }
    else { setErr(res.payload); toast(res.payload, 'danger'); }
  };

  // Modération : l'organisateur demande la suppression, le message disparaît en attendant l'admin
  const moderate = async (m) => {
    setErr(null);
    const res = await dispatch(postEventMessage({ event_id: Number(id), message_id: m.id, action: 'moderate' }));
    if (res.meta.requestStatus === 'fulfilled') setHidden((h) => [...h, m.id]);
    else setErr(res.payload);
  };

  return (
    <>
      <Link to="/events" className="fw-semibold text-decoration-none">← Tous les événements</Link>
      <Card className="my-3">
        <div className="ch-event-cover ch-detail-cover" style={coverStyle(ev, e.image)}>{coverEmoji(ev, e.image)}</div>
        <Card.Body>
          <Card.Title as="h3">{e.name}</Card.Title>
          <div className="mb-2">
            <Badge bg="secondary" className="me-1">{e.online ? 'Distanciel' : 'Présentiel'}</Badge>
            <Badge bg={e.paid ? 'warning' : 'success'} text={e.paid ? 'dark' : undefined}>{e.paid ? `${e.price} €` : 'Gratuit'}</Badge>
          </div>
          <p className="text-muted small">
            Du {e.start?.toLocaleDateString('fr-FR')} au {e.end?.toLocaleDateString('fr-FR')}
            {e.organizer && <> · Organisé par {e.organizer}</>} · {e.count}{e.max ? ` / ${e.max}` : ''} participants
          </p>
          <Card.Text>{e.intro}</Card.Text>

          {info && <Alert variant="success">{info}</Alert>}
          {err && <Alert variant="danger">{err}</Alert>}
          {registered && !info && <Alert variant="success">Tu es inscrit à cet événement.</Alert>}

          {user?.is_premium && !isOrganizer && !registered && (
            e.full ? <Alert variant="secondary" className="mb-0">Cet événement est complet.</Alert>
              : <Button onClick={() => (e.paid ? setShowPay(true) : subscribe())}>
                S&apos;inscrire{e.paid ? ` (${e.price} €)` : ''}
              </Button>
          )}
          {!user && <Alert variant="info" className="mb-0"><Link to="/login">Connecte-toi</Link> en premium pour t&apos;inscrire.</Alert>}
          {user && !user.is_premium && <Alert variant="info" className="mb-0">Passe <Link to="/premium">premium</Link> pour t&apos;inscrire.</Alert>}
        </Card.Body>
      </Card>

      <h5 className="mt-4">💬 Discussion</h5>
      <ListGroup className="mb-3">
        {messages.length === 0 && <ListGroup.Item className="text-muted">Aucun message.</ListGroup.Item>}
        {messages.map((m) => (
          <ListGroup.Item key={m.id} className="d-flex justify-content-between align-items-start">
            <div>
              <strong>{m.pseudo ?? m.sender_pseudo ?? m.user?.pseudo ?? 'Anonyme'}</strong>
              <div>{m.message ?? m.content}</div>
            </div>
            {isOrganizer && <Button size="sm" variant="outline-danger" onClick={() => moderate(m)}>Modération</Button>}
          </ListGroup.Item>
        ))}
      </ListGroup>
      {user ? (
        <Form onSubmit={handleSubmit(send)} className="d-flex gap-2">
          <Form.Control placeholder="Ton message…" {...register('message', { required: true })} />
          <Button type="submit">Envoyer</Button>
        </Form>
      ) : <p className="text-muted">Connecte-toi pour laisser un message.</p>}

      <Modal show={showPay} onHide={() => setShowPay(false)}>
        <Modal.Header closeButton><Modal.Title>Paiement (Stripe simulé)</Modal.Title></Modal.Header>
        <Modal.Body>
          <p>Inscription : <strong>{e.price} €</strong></p>
          <p className="small text-muted mb-0">
            Dont {(e.price * FEE).toFixed(2)} € de taxe pour le site (10 %) ; {(e.price * (1 - FEE)).toFixed(2)} € reversés à l&apos;organisateur.
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowPay(false)}>Annuler</Button>
          <Button onClick={subscribe}>Payer {e.price} € (simulé)</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

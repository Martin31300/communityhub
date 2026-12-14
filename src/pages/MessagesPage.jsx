import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Alert, Card, Form, ListGroup } from 'react-bootstrap';
import { fetchMessages } from '../features/messages/messagesSlice';

// Forme d'un message (partiellement vérifiée) : { id, message, created_at, sender_pseudo }
const senderOf = (m) => m.sender_pseudo ?? m.sender?.pseudo;
export default function MessagesPage() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((s) => s.messages);
  const [search, setSearch] = useState('');
  const [sender, setSender] = useState('');

  useEffect(() => { dispatch(fetchMessages()); }, [dispatch]);

  const senders = useMemo(() => [...new Set(items.map(senderOf))].filter(Boolean), [items]);

  // Filtre côté client : texte du message + expéditeur
  const filtered = items.filter(
    (m) =>
      (!sender || senderOf(m) === sender) &&
      (m.message ?? m.content ?? '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <h2 className="mb-3">Mes messages</h2>
      {error && <Alert variant="danger">{error}</Alert>}
      <div className="d-flex gap-2 mb-3">
        <Form.Control placeholder="Rechercher dans les messages" value={search} onChange={(e) => setSearch(e.target.value)} />
        <Form.Select style={{ maxWidth: 220 }} value={sender} onChange={(e) => setSender(e.target.value)}>
          <option value="">Tous les expéditeurs</option>
          {senders.map((s) => <option key={s} value={s}>{s}</option>)}
        </Form.Select>
      </div>
      {loading && <p>Chargement…</p>}
      {!loading && filtered.length === 0 && <p className="text-muted">Aucun message.</p>}
      <ListGroup>
        {filtered.map((m) => (
          <ListGroup.Item key={m.id}>
            <Card.Subtitle className="text-muted mb-1">
              {senderOf(m)} · {m.created_at}
            </Card.Subtitle>
            {m.message ?? m.content}
          </ListGroup.Item>
        ))}
      </ListGroup>
    </>
  );
}

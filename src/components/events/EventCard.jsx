import { Link } from 'react-router-dom';
import { Card } from 'react-bootstrap';
import { eventInfo } from './eventInfo';
import { coverEmoji, coverStyle } from './eventCover';

// Carte d'un événement dans la liste (style e-boutique)
export default function EventCard({ event }) {
  const e = eventInfo(event);
  return (
    <Card className="ch-event">
      <div className="ch-event-cover" style={coverStyle(event, e.image)}>
        {coverEmoji(event, e.image)}
        <span className="ch-price">{e.paid ? `${e.price} €` : 'Gratuit'}</span>
      </div>
      <Card.Body className="d-flex flex-column">
        <div className="mb-2 d-flex gap-2 flex-wrap">
          <span className="ch-chip">{e.online ? '💻 Distanciel' : '📍 Présentiel'}</span>
          {event.category_name && <span className="ch-chip">{event.category_name}</span>}
        </div>
        <Card.Title as="h5">{e.name}</Card.Title>
        <Card.Text className="text-muted flex-grow-1">
          {e.intro.slice(0, 90)}{e.intro.length > 90 ? '…' : ''}
        </Card.Text>
        <div className="ch-meta mb-1">📅 {e.start?.toLocaleDateString('fr-FR')} → {e.end?.toLocaleDateString('fr-FR')}</div>
        <div className="ch-meta mb-3">👥 {e.count}{e.max ? ` / ${e.max}` : ''} participants</div>
        <Link to={`/events/${event.id}`} className="btn btn-primary btn-sm stretched-link">Voir le détail</Link>
      </Card.Body>
    </Card>
  );
}

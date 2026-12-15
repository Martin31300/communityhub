import { Link } from 'react-router-dom';
import { Badge, Card } from 'react-bootstrap';
import { eventInfo } from './eventInfo';

// Carte d'un événement dans la liste (style e-boutique)
export default function EventCard({ event }) {
  const e = eventInfo(event);
  return (
    <Card className="h-100">
      {e.image && <Card.Img variant="top" src={e.image} style={{ height: 160, objectFit: 'cover' }} />}
      <Card.Body className="d-flex flex-column">
        <Card.Title as="h5">{e.name}</Card.Title>
        <div className="mb-2">
          <Badge bg="secondary" className="me-1">{e.online ? 'Distanciel' : 'Présentiel'}</Badge>
          <Badge bg={e.paid ? 'warning' : 'success'} text={e.paid ? 'dark' : undefined}>
            {e.paid ? `${e.price} €` : 'Gratuit'}
          </Badge>
        </div>
        <Card.Text className="small text-muted">
          Du {e.start?.toLocaleDateString('fr-FR')} au {e.end?.toLocaleDateString('fr-FR')}
        </Card.Text>
        <Card.Text className="flex-grow-1">{e.intro.slice(0, 100)}{e.intro.length > 100 ? '…' : ''}</Card.Text>
        <Link to={`/events/${event.id}`} className="btn btn-primary btn-sm mt-auto">Voir le détail</Link>
      </Card.Body>
    </Card>
  );
}

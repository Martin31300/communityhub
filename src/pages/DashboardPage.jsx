import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Badge, Button, Card, ListGroup } from 'react-bootstrap';

export default function DashboardPage() {
  const user = useSelector((s) => s.auth.user);

  return (
    <>
      <h2 className="mb-3">Dashboard</h2>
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
    </>
  );
}

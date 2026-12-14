import { Link } from 'react-router-dom';
import { Button } from 'react-bootstrap';

export default function HomePage() {
  return (
    <div className="text-center py-5">
      <h1>CommunityHub</h1>
      <p className="lead">
        Créez des événements, proposez vos compétences, échangez et développez votre réseau.
      </p>
      <Button as={Link} to="/register" className="me-2">S'inscrire</Button>
      <Button as={Link} to="/login" variant="outline-secondary">Se connecter</Button>
    </div>
  );
}

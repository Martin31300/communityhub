import { Link } from 'react-router-dom';
import { Button } from 'react-bootstrap';

export default function NotFoundPage() {
  return (
    <div className="text-center py-5">
      <div style={{ fontSize: 80 }}>🧭</div>
      <h1>404</h1>
      <p className="text-muted">Cette page n&apos;existe pas.</p>
      <Button as={Link} to="/">Retour à l&apos;accueil</Button>
    </div>
  );
}

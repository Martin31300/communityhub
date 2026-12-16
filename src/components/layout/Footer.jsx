import { Link } from 'react-router-dom';
import { Col, Container, Row } from 'react-bootstrap';

export default function Footer() {
  return (
    <footer className="ch-footer">
      <Container>
        <Row className="gy-3">
          <Col md={6}>
            <div className="ch-brand text-white mb-2"><span className="ch-logo">C</span> CommunityHub</div>
            <small>Événements, compétences et réseau : tout ce qui rapproche votre communauté.</small>
          </Col>
          <Col md={3}>
            <strong className="text-white">Explorer</strong>
            <div className="d-flex flex-column mt-2 gap-1">
              <Link to="/events">Événements</Link>
              <Link to="/register">Créer un compte</Link>
              <Link to="/contact">Nous contacter</Link>
            </div>
          </Col>
          <Col md={3}>
            <strong className="text-white">Mon espace</strong>
            <div className="d-flex flex-column mt-2 gap-1">
              <Link to="/login">Connexion</Link>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/premium">Passer premium</Link>
            </div>
          </Col>
        </Row>
        <hr className="border-secondary mt-4" />
        <small>© {new Date().getFullYear()} CommunityHub · Projet de formation</small>
      </Container>
    </footer>
  );
}

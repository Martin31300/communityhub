import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Navbar, Nav, NavDropdown, Container, Button } from 'react-bootstrap';
import { logout } from '../../features/auth/authSlice';

export default function MainNavbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, user } = useSelector((s) => s.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const initial = (user?.pseudo ?? '?').charAt(0).toUpperCase();

  return (
    <Navbar expand="lg" className="ch-nav">
      <Container>
        <Navbar.Brand as={Link} to="/" className="ch-brand">
          <span className="ch-logo">C</span> CommunityHub
        </Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="me-auto ms-lg-3">
            <Nav.Link as={NavLink} to="/events" end>Événements</Nav.Link>
            <Nav.Link as={NavLink} to="/contact">Contact</Nav.Link>
          </Nav>
          <Nav className="align-items-lg-center gap-1">
            {token ? (
              <>
                {user?.is_premium && (
                  <Button as={Link} to="/events/new" size="sm" className="me-2">+ Proposer un event</Button>
                )}
                <NavDropdown align="end" title={<><span className="ch-avatar">{initial}</span>{user?.pseudo ?? 'Mon espace'}</>}>
                  <NavDropdown.Item as={Link} to="/dashboard">📊 Dashboard</NavDropdown.Item>
                  {user?.is_premium ? (
                    <>
                      <NavDropdown.Item as={Link} to="/skills">🛠️ Compétences</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/contacts">👥 Contacts</NavDropdown.Item>
                      <NavDropdown.Item as={Link} to="/messages">💬 Messages</NavDropdown.Item>
                    </>
                  ) : (
                    <NavDropdown.Item as={Link} to="/premium">⭐ Passer premium</NavDropdown.Item>
                  )}
                  <NavDropdown.Item as={Link} to="/admin/categories">🏷️ Catégories (admin)</NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={handleLogout}>Déconnexion</NavDropdown.Item>
                </NavDropdown>
              </>
            ) : (
              <>
                <Nav.Link as={NavLink} to="/login">Connexion</Nav.Link>
                <Button as={Link} to="/register" size="sm">Inscription</Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

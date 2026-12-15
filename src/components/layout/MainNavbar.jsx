import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { logout } from '../../features/auth/authSlice';

export default function MainNavbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, user } = useSelector((s) => s.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <Navbar bg="dark" variant="dark" expand="md">
      <Container>
        <Navbar.Brand as={Link} to="/">CommunityHub</Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/events" end>Événements</Nav.Link>
            <Nav.Link as={NavLink} to="/contact">Contact</Nav.Link>
            {token && <Nav.Link as={NavLink} to="/dashboard">Dashboard</Nav.Link>}
            {user?.is_premium && (
              <>
                <Nav.Link as={NavLink} to="/events/new">Proposer un event</Nav.Link>
                <Nav.Link as={NavLink} to="/skills">Compétences</Nav.Link>
                <Nav.Link as={NavLink} to="/contacts">Contacts</Nav.Link>
                <Nav.Link as={NavLink} to="/messages">Messages</Nav.Link>
              </>
            )}
          </Nav>
          <Nav>
            {token ? (
              <Button variant="outline-light" size="sm" onClick={handleLogout}>Déconnexion</Button>
            ) : (
              <>
                <Nav.Link as={NavLink} to="/login">Connexion</Nav.Link>
                <Nav.Link as={NavLink} to="/register">Inscription</Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

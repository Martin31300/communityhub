import { Outlet } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import MainNavbar from './MainNavbar';
import Footer from './Footer';
import Toasts from '../common/Toasts';

export default function AppLayout() {
  return (
    <>
      <MainNavbar />
      <Container as="main" className="py-4">
        <Outlet />
      </Container>
      <Footer />
      <Toasts />
    </>
  );
}

import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Spinner } from 'react-bootstrap';

// Pages réservées aux utilisateurs connectés
export default function ProtectedRoute() {
  const { token, user } = useSelector((s) => s.auth);
  if (!token) return <Navigate to="/login" replace />;
  if (!user) return <Spinner className="m-5" />; // profil en cours de chargement
  return <Outlet />;
}

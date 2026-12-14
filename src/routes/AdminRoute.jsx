import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Pages réservées aux admins (sera utilisée pour la création de catégories)
export default function AdminRoute() {
  const user = useSelector((s) => s.auth.user);
  return user?.role === 'admin' ? <Outlet /> : <Navigate to="/" replace />;
}

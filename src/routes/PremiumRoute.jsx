import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Pages réservées aux membres premium
export default function PremiumRoute() {
  const user = useSelector((s) => s.auth.user);
  return user?.is_premium ? <Outlet /> : <Navigate to="/premium" replace />;
}

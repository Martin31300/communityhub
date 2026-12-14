import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProfile } from './features/auth/authSlice';
import Router from './routes/Router';

export default function App() {
  const dispatch = useDispatch();
  const { token, user } = useSelector((s) => s.auth);

  // Au rechargement de la page : on récupère le profil si on a un token
  useEffect(() => {
    if (token && !user) dispatch(fetchProfile());
  }, [token, user, dispatch]);

  return <Router />;
}

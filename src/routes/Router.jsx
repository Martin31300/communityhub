import { Routes, Route } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import ProtectedRoute from './ProtectedRoute';
import PremiumRoute from './PremiumRoute';
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import ContactPage from '../pages/ContactPage';
import DashboardPage from '../pages/DashboardPage';
import PremiumPage from '../pages/PremiumPage';
import MySkillPage from '../pages/MySkillPage';
import ContactsPage from '../pages/ContactsPage';
import MessagesPage from '../pages/MessagesPage';
import EventsPage from '../pages/EventsPage';
import EventDetailPage from '../pages/EventDetailPage';
import EventFormPage from '../pages/EventFormPage';
import CategoriesAdminPage from '../pages/CategoriesAdminPage';
import NotFoundPage from '../pages/NotFoundPage';

export default function Router() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/events/:id" element={<EventDetailPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/premium" element={<PremiumPage />} />
          <Route path="/admin/categories" element={<CategoriesAdminPage />} />
          <Route element={<PremiumRoute />}>
            <Route path="/skills" element={<MySkillPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="/messages" element={<MessagesPage />} />
            <Route path="/events/new" element={<EventFormPage />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

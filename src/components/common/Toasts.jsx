import { useSyncExternalStore } from 'react';
import { Toast, ToastContainer } from 'react-bootstrap';
import { dismiss, getToasts, subscribe } from './toast';

// Affiche les notifications en bas à droite de l'écran
export default function Toasts() {
  const toasts = useSyncExternalStore(subscribe, getToasts);
  return (
    <ToastContainer position="bottom-end" className="p-3" style={{ zIndex: 2000, position: 'fixed' }}>
      {toasts.map((t) => (
        <Toast key={t.id} bg={t.variant} onClose={() => dismiss(t.id)} show>
          <Toast.Body className={t.variant === 'warning' ? '' : 'text-white'}>
            {t.variant === 'success' ? '✅ ' : t.variant === 'danger' ? '⚠️ ' : ''}{t.text}
          </Toast.Body>
        </Toast>
      ))}
    </ToastContainer>
  );
}

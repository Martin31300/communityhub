import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import AdminRoute from './AdminRoute';

function setup(user) {
  const store = configureStore({ reducer: { auth: () => ({ user }) } });
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/admin']}>
        <Routes>
          <Route path="/" element={<p>Accueil</p>} />
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<p>Zone admin</p>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </Provider>
  );
}

describe('AdminRoute', () => {
  it('laisse passer un admin', () => {
    setup({ role: 'admin' });
    expect(screen.getByText('Zone admin')).toBeInTheDocument();
  });
  it('renvoie un simple utilisateur vers l\'accueil', () => {
    setup({ role: 'user' });
    expect(screen.getByText('Accueil')).toBeInTheDocument();
  });
});

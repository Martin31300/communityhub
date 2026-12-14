import { createSlice } from '@reduxjs/toolkit';
import { api, EP } from '../../services/api';
import { makeThunk } from '../../app/makeThunk';

export const login = makeThunk('auth/login', (data) => api(EP.login, { method: 'POST', body: data }));
export const register = makeThunk('auth/register', (formData) => api(EP.register, { method: 'POST', body: formData }));
export const fetchProfile = makeThunk('auth/fetchProfile', () => api(EP.me));

const authSlice = createSlice({
  name: 'auth',
  initialState: { token: localStorage.getItem('token'), user: null, loading: false, error: null },
  reducers: {
    logout(state) {
      state.token = null;
      state.user = null;
      localStorage.removeItem('token');
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (b) => {
    b.addCase(login.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(login.fulfilled, (s, { payload }) => {
        s.loading = false;
        s.token = payload.token;
        s.user = payload.user ?? null;
        localStorage.setItem('token', payload.token);
      })
      .addCase(login.rejected, (s, { payload }) => { s.loading = false; s.error = payload; })
      .addCase(register.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(register.fulfilled, (s) => { s.loading = false; })
      .addCase(register.rejected, (s, { payload }) => { s.loading = false; s.error = payload; })
      .addCase(fetchProfile.fulfilled, (s, { payload }) => { s.user = payload.user ?? payload; })
      .addCase(fetchProfile.rejected, (s) => {
        // token invalide ou expiré : on déconnecte
        s.token = null;
        s.user = null;
        localStorage.removeItem('token');
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;

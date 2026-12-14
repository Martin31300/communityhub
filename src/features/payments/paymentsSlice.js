import { createSlice } from '@reduxjs/toolkit';
import { api, EP } from '../../services/api';
import { makeThunk } from '../../app/makeThunk';

// Paiement Stripe simulé : on n'envoie jamais de vraie carte
export const payPremium = makeThunk('payments/premium', () =>
  api(EP.premium, { method: 'POST', body: { simulated: true } })
);

const paymentsSlice = createSlice({
  name: 'payments',
  initialState: { loading: false, error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(payPremium.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(payPremium.fulfilled, (s) => { s.loading = false; })
      .addCase(payPremium.rejected, (s, { payload }) => { s.loading = false; s.error = payload; });
  },
});

export default paymentsSlice.reducer;

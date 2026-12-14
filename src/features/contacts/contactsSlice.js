import { createSlice } from '@reduxjs/toolkit';
import { api, EP } from '../../services/api';
import { makeThunk } from '../../app/makeThunk';

export const fetchContacts = makeThunk('contacts/fetch', () => api(EP.contacts));
// Demande de contact : le destinataire devra la valider
export const addContact = makeThunk('contacts/add', (pseudo) => api(EP.contacts, { method: 'POST', body: { pseudo } }));
// status : 'accepted' ou 'refused'
export const answerContact = makeThunk('contacts/answer', ({ id, status }) =>
  api(`${EP.contacts}/${id}`, { method: 'PATCH', body: { status } })
);

const contactsSlice = createSlice({
  name: 'contacts',
  initialState: { items: [], loading: false, error: null, info: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchContacts.pending, (s) => { s.loading = true; })
      .addCase(fetchContacts.fulfilled, (s, { payload }) => { s.loading = false; s.items = payload.contacts ?? payload; })
      .addCase(fetchContacts.rejected, (s, { payload }) => { s.loading = false; s.error = payload; })
      .addCase(addContact.fulfilled, (s) => { s.error = null; s.info = 'Demande envoyée, en attente de validation.'; })
      .addCase(addContact.rejected, (s, { payload }) => { s.error = payload; s.info = null; })
      .addCase(answerContact.rejected, (s, { payload }) => { s.error = payload; });
  },
});

export default contactsSlice.reducer;

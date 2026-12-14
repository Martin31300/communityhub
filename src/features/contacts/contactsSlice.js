import { createSlice } from '@reduxjs/toolkit';
import { api, EP } from '../../services/api';
import { makeThunk } from '../../app/makeThunk';

export const fetchContacts = makeThunk('contacts/fetch', () => api(EP.contacts));
// Demande de contact : le destinataire devra la valider
// L'API veut un receiver_id : on retrouve l'id à partir du pseudo saisi
export const addContact = makeThunk('contacts/add', async (pseudo) => {
  const res = await api(EP.users);
  const users = res.users ?? res;
  const target = users.find((u) => u.pseudo?.toLowerCase() === pseudo.trim().toLowerCase());
  if (!target) throw new Error('Utilisateur introuvable');
  return api(EP.contactsAdd, { method: 'POST', body: { receiver_id: target.id } });
});
// status : 'accepted' ou 'refused' (la route de refus n'est pas confirmée)
export const answerContact = makeThunk('contacts/answer', ({ id, status }) =>
  status === 'accepted'
    ? api(EP.contactsAccept, { method: 'POST', body: { id, contact_id: id } })
    : api(EP.contacts, { method: 'DELETE', body: { id, contact_id: id } })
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

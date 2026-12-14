import { createSlice } from '@reduxjs/toolkit';
import { api, EP } from '../../services/api';
import { makeThunk } from '../../app/makeThunk';

export const fetchMessages = makeThunk('messages/fetch', () => api(EP.messages));
export const sendMessage = makeThunk('messages/send', (data) => api(EP.messagesSend, { method: 'POST', body: data }));

const messagesSlice = createSlice({
  name: 'messages',
  initialState: { items: [], loading: false, error: null, info: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchMessages.pending, (s) => { s.loading = true; })
      .addCase(fetchMessages.fulfilled, (s, { payload }) => { s.loading = false; s.items = payload.messages ?? payload; })
      .addCase(fetchMessages.rejected, (s, { payload }) => { s.loading = false; s.error = payload; })
      .addCase(sendMessage.fulfilled, (s) => { s.error = null; s.info = 'Message envoyé.'; })
      .addCase(sendMessage.rejected, (s, { payload }) => { s.error = payload; s.info = null; });
  },
});

export default messagesSlice.reducer;

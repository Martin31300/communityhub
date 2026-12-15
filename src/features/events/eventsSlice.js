import { createSlice } from '@reduxjs/toolkit';
import { api, EP } from '../../services/api';
import { makeThunk } from '../../app/makeThunk';

export const fetchEvents = makeThunk('events/fetchAll', () => api(EP.events));
export const fetchCategories = makeThunk('events/fetchCategories', () => api(EP.categories));
export const addCategory = makeThunk('events/addCategory', (data) => api(EP.categoriesAdd, { method: 'POST', body: data }));
export const fetchEvent = makeThunk('events/fetchOne', (id) => api(EP.eventShow, { query: { id } }));
export const addEvent = makeThunk('events/add', (data) => api(EP.eventsAdd, { method: 'POST', body: data }));
export const registerToEvent = makeThunk('events/register', (data) => api(EP.eventRegister, { method: 'POST', body: data }));
export const postEventMessage = makeThunk('events/postMessage', (data) => api(EP.eventMessage, { method: 'POST', body: data }));
export const likeOrganizer = makeThunk('events/like', (data) => api(EP.userLike, { method: 'POST', body: data }));

const eventsSlice = createSlice({
  name: 'events',
  initialState: { items: [], categories: [], current: null, loading: false, error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchEvents.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(fetchEvents.fulfilled, (s, { payload }) => { s.loading = false; s.items = payload.events ?? payload; })
      .addCase(fetchEvents.rejected, (s, { payload }) => { s.loading = false; s.error = payload; })
      .addCase(fetchCategories.fulfilled, (s, { payload }) => { s.categories = payload.categories ?? payload; })
      .addCase(fetchEvent.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(fetchEvent.fulfilled, (s, { payload }) => { s.loading = false; s.current = { ...(payload.event ?? payload), messages: payload.messages ?? [], registrations: payload.registrations ?? payload.event?.registrations }; })
      .addCase(fetchEvent.rejected, (s, { payload }) => { s.loading = false; s.error = payload; });
  },
});

export default eventsSlice.reducer;

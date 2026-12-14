import { createSlice } from '@reduxjs/toolkit';
import { api, EP } from '../../services/api';
import { makeThunk } from '../../app/makeThunk';

export const fetchMySkills = makeThunk('skills/fetchMine', () => api(EP.skills, { query: { mine: 1 } }));
export const addSkill = makeThunk('skills/add', (data) => api(EP.skills, { method: 'POST', body: data }));

const skillsSlice = createSlice({
  name: 'skills',
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchMySkills.pending, (s) => { s.loading = true; })
      .addCase(fetchMySkills.fulfilled, (s, { payload }) => { s.loading = false; s.items = payload.skills ?? payload; })
      .addCase(fetchMySkills.rejected, (s, { payload }) => { s.loading = false; s.error = payload; })
      .addCase(addSkill.fulfilled, (s, { payload }) => { s.items.unshift(payload.skill ?? payload); s.error = null; })
      .addCase(addSkill.rejected, (s, { payload }) => { s.error = payload; });
  },
});

export default skillsSlice.reducer;

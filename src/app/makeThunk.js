import { createAsyncThunk } from '@reduxjs/toolkit';

// Évite de répéter le try/catch dans chaque thunk
export const makeThunk = (type, fn) =>
  createAsyncThunk(type, async (arg, { rejectWithValue }) => {
    try {
      return await fn(arg);
    } catch (e) {
      return rejectWithValue(e.message);
    }
  });

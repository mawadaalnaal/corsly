// src/features/recommendations/recommendationsSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { addRecommendation } from './recommendationsAPI';

export const submitRecommendation = createAsyncThunk(
  'recommendations/submit',
  async ({ data, token }, thunkAPI) => {
    try {
      return await addRecommendation(data, token);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

const recommendationsSlice = createSlice({
  name: 'recommendations',
  initialState: {
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(submitRecommendation.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(submitRecommendation.fulfilled, (state) => {
        state.status = 'succeeded';
        state.error = null;
      })
      .addCase(submitRecommendation.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload?.message || 'حدث خطأ ما';
      });
  },
});

export default recommendationsSlice.reducer;

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:8000/api/admin';

export const fetchRecommendations = createAsyncThunk(
  'admin/fetchRecommendations',
  async ({ token }, thunkAPI) => {
    try {
      const response = await axios.get(`${API_URL}/recommendations`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || 'حدث خطأ');
    }
  }
);

export const deleteRecommendation = createAsyncThunk(
  'admin/deleteRecommendation',
  async ({ id, token }, thunkAPI) => {
    try {
      await axios.delete(`${API_URL}/recommendations/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return id;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || 'حدث خطأ عند الحذف');
    }
  }
);

const adminRecommendationsSlice = createSlice({
  name: 'adminRecommendations',
  initialState: {
    recommendations: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRecommendations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRecommendations.fulfilled, (state, action) => {
        state.loading = false;
        state.recommendations = action.payload.data;
      })
      .addCase(fetchRecommendations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteRecommendation.fulfilled, (state, action) => {
        state.recommendations = state.recommendations.filter(
          (rec) => rec.id !== action.payload
        );
      });
  },
});

export default adminRecommendationsSlice.reducer;

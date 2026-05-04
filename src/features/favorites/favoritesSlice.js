// favoritesSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  fetchFavoritesAPI,
  addToFavoritesAPI,
  removeFromFavoritesAPI,
} from './favoritesAPI';

export const fetchFavorites = createAsyncThunk(
  'favorites/fetchFavorites',
  async (_, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const data = await fetchFavoritesAPI(token);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message || 'Failed to fetch favorites');
    }
  }
);

export const addFavorite = createAsyncThunk(
  'favorites/addFavorite',
  async (courseId, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const data = await addToFavoritesAPI(courseId, token);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message || 'Failed to add favorite');
    }
  }
);

export const removeFavorite = createAsyncThunk(
  'favorites/removeFavorite',
  async (favoriteId, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      await removeFromFavoritesAPI(favoriteId, token);
      return favoriteId;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message || 'Failed to remove favorite');
    }
  }
);

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
    removing: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFavorites.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchFavorites.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchFavorites.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })

      .addCase(addFavorite.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(addFavorite.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items.push(action.payload);
      })
      .addCase(addFavorite.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })

      .addCase(removeFavorite.pending, (state, action) => {
        state.removing = action.meta.arg;
        state.error = null;
      })
      .addCase(removeFavorite.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
        state.removing = null;
      })
      .addCase(removeFavorite.rejected, (state, action) => {
        state.removing = null;
        state.error = action.payload;
      });
  },
});

export default favoritesSlice.reducer;

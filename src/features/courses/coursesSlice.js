import { createSlice, createAsyncThunk, createEntityAdapter } from '@reduxjs/toolkit';
import axios from 'axios';

// ✅ إنشاء axios instance (أفضل للأداء والتحكم)
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api',
  timeout: 5000,
});

// ✅ إعداد adapter لإدارة البيانات بكفاءة
const coursesAdapter = createEntityAdapter({
  selectId: (course) => course.id,
});

const initialState = coursesAdapter.getInitialState({
  loading: 'idle', // idle | pending | succeeded | failed
  error: null,
});

// ✅ Async thunk مع معالجة الأخطاء بشكل واضح
export const fetchCourses = createAsyncThunk(
  'courses/fetchCourses',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/courses');
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'فشل في تحميل الكورسات');
    }
  }
);

const coursesSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourses.pending, (state) => {
        state.loading = 'pending';
        state.error = null;
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.loading = 'succeeded';
        coursesAdapter.setAll(state, action.payload);
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.loading = 'failed';
        state.error = action.payload || action.error.message;
      });
  },
});

export default coursesSlice.reducer;

// ✅ Selectors (تستخدم بكفاءة في المكونات)
export const {
  selectAll: selectAllCourses,
  selectById: selectCourseById,
  selectIds: selectCourseIds,
} = coursesAdapter.getSelectors((state) => state.courses);

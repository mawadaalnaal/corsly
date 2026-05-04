import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  fetchAdminCourses,
  createCourse,
  updateCourse,
  deleteCourse,
} from "./adminCoursesAPI";

// جلب كل الكورسات
export const getAdminCourses = createAsyncThunk(
  "adminCourses/getAll",
  async (_, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    const response = await fetchAdminCourses(token);
    return response.data.data;
  }
);

// إضافة كورس جديد
export const addAdminCourse = createAsyncThunk(
  "adminCourses/add",
  async (courseData, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    await createCourse(courseData, token);
    const response = await fetchAdminCourses(token);
    return response.data.data;
  }
);

// تعديل كورس
export const editAdminCourse = createAsyncThunk(
  "adminCourses/edit",
  async ({ id, courseData }, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    const response = await updateCourse(id, courseData, token);
    return response.data.data;
  }
);

// حذف كورس
export const removeAdminCourse = createAsyncThunk(
  "adminCourses/remove",
  async (id, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    await deleteCourse(id, token);
    return id;
  }
);

const adminCoursesSlice = createSlice({
  name: "adminCourses",
  initialState: {
    courses: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAdminCourses.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAdminCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.courses = action.payload;
      })
      .addCase(getAdminCourses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addAdminCourse.fulfilled, (state, action) => {
        state.courses = action.payload;
      })
      .addCase(editAdminCourse.fulfilled, (state, action) => {
        const index = state.courses.findIndex((c) => c.id === action.payload.id);
        if (index !== -1) {
          state.courses[index] = action.payload;
        }
      })
      .addCase(removeAdminCourse.fulfilled, (state, action) => {
        state.courses = state.courses.filter((c) => c.id !== action.payload);
      });
  },
});

export default adminCoursesSlice.reducer;

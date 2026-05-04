import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchUsersFromAPI, deleteUserFromAPI } from "./adminUsersAPI";

// جلب المستخدمين
export const fetchAdminUsers = createAsyncThunk(
  "adminUsers/fetch",
  async (token) => {
    const response = await fetchUsersFromAPI(token);
    // إذا بيانات المستخدمين موجودة في response.data أو response.data.data
    // عدل السطر التالي حسب شكل الاستجابة (مثلاً: response.data.data)
    return Array.isArray(response.data) ? response.data : response.data.data || [];
  }
);

// حذف مستخدم
export const deleteAdminUser = createAsyncThunk(
  "adminUsers/delete",
  async ({ id, token }, thunkAPI) => {
    try {
      await deleteUserFromAPI(id, token);
      return id;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "حدث خطأ أثناء الحذف");
    }
  }
);

const adminUsersSlice = createSlice({
  name: "adminUsers",
  initialState: {
    users: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdminUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAdminUsers.fulfilled, (state, action) => {
        state.loading = false;
        // تأكد إن users دايمًا مصفوفة
        state.users = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchAdminUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(deleteAdminUser.fulfilled, (state, action) => {
        state.users = state.users.filter((user) => user.id !== action.payload);
      })
      .addCase(deleteAdminUser.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export default adminUsersSlice.reducer;

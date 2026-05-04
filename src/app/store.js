import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import favoritesReducer from '../features/favorites/favoritesSlice';
import { coursesApi } from '../features/courses/coursesAPI';
import coursesReducer from '../features/courses/coursesSlice';
import recommendationsReducer from '../features/recommendations/recommendationsSlice';
import adminCoursesReducer from '../features/admin/adminCoursesSlice'; 
import adminUsersReducer from "../features/admin/adminUsersSlice";
import adminRecommendationsReducer from "../features/admin/adminRecommendationsSlice";
import chatReducer from "../features/chat/chatSlice";
import { categoriesAPI } from '../features/categories/categoriesAPI';
import { pathsApi } from '../features/paths/pathsAPI';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    courses: coursesReducer,
    favorites: favoritesReducer,
    recommendations: recommendationsReducer,
    adminUsers: adminUsersReducer,
    adminCourses: adminCoursesReducer,
    adminRecommendations: adminRecommendationsReducer,
    chat: chatReducer,

    // ✅ APIs
    [coursesApi.reducerPath]: coursesApi.reducer,
    [categoriesAPI.reducerPath]: categoriesAPI.reducer,
    [pathsApi.reducerPath]: pathsApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      coursesApi.middleware,
      categoriesAPI.middleware,
      pathsApi.middleware // 🔥 مهم جدًا
    ),
});
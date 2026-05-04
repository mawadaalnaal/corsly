// src/features/categories/categoriesAPI.js

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const categoriesAPI = createApi({
  reducerPath: 'categoriesAPI',

  baseQuery: fetchBaseQuery({
    baseUrl: 'http://127.0.0.1:8000/api',
  }),

  tagTypes: ['Categories'],

  endpoints: (builder) => ({

    // 🔥 جلب التصنيفات
    getCategories: builder.query({
      query: () => '/categories',

      // ✅ caching
      keepUnusedDataFor: 300, // 5 دقائق

      providesTags: ['Categories'],
    }),

  }),
});

export const { useGetCategoriesQuery } = categoriesAPI;
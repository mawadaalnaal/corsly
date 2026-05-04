// src/features/paths/pathsAPI.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api/';

export const pathsApi = createApi({
  reducerPath: 'pathsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('token');
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      headers.set('Accept', 'application/json');
      return headers;
    },
  }),

  tagTypes: ['Paths'],

  endpoints: (builder) => ({

    // 🔥 جلب كل المسارات
    getLearningPaths: builder.query({
      query: () => 'paths',
      providesTags: ['Paths'],
    }),

    // 🔥 جلب مسار واحد مع steps + courses
    getLearningPathById: builder.query({
      query: (id) => `paths/${id}`,
      providesTags: (result, error, id) => [{ type: 'Paths', id }],
    }),

    // 🔥 إضافة Step لمسار
    addStepToPath: builder.mutation({
      query: ({ pathId, data }) => ({
        url: `paths/${pathId}/steps`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Paths'],
    }),

    // 🔥 إضافة Course ل Step
    addCourseToStep: builder.mutation({
      query: ({ stepId, data }) => ({
        url: `paths/steps/${stepId}/courses`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Paths'],
    }),

    // 🔥 حذف Path
    deletePath: builder.mutation({
      query: (id) => ({
        url: `paths/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Paths'],
    }),

  }),
});

export const {
  useGetLearningPathsQuery,
  useGetLearningPathByIdQuery,
  useAddStepToPathMutation,
  useAddCourseToStepMutation,
  useDeletePathMutation,
} = pathsApi;
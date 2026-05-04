// src/features/courses/coursesAPI.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api/';

export const coursesApi = createApi({
  reducerPath: 'coursesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    // أضفنا هذا الجزء لإرسال التوكن تلقائياً مع كل طلب إذا كان المستخدم مسجلاً
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('token'); // أو أي مكان تخزنين فيه التوكن
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      headers.set('Accept', 'application/json');
      return headers;
    },
  }),
  tagTypes: ['Courses', 'Quiz'],
  endpoints: (builder) => ({
    getCourses: builder.query({
      query: () => 'courses',
      providesTags: ['Courses'],
      keepUnusedDataFor: 60,
    }),
    getCourseById: builder.query({
      query: (id) => `courses/${id}`,
      providesTags: (result, error, id) => [{ type: 'Courses', id }],
    }),
    // دالة إنهاء الكورس وتوليد الكويز
    completeCourse: builder.mutation({
      query: (courseId) => ({
        url: `courses/${courseId}/complete`,
        method: 'POST',
      }),
      invalidatesTags: ['Courses'],
    }),
    // دالة إرسال نتيجة الكويز لحفظها
    submitQuizResult: builder.mutation({
      query: (data) => ({
        url: `quizzes/submit`,
        method: 'POST',
        body: data, // يحتوي على quiz_id و score
      }),
      invalidatesTags: ['Quiz'],
    }),
    searchCourses: builder.query({
      query: (term) => `courses/search?query=${encodeURIComponent(term)}`,
    }),
    getCoursesByCategory: builder.query({
      query: (id) => `courses/category/${id}`,
    }),
  
  }),
});

export const {
  useGetCoursesQuery,
  useGetCourseByIdQuery,
  useSearchCoursesQuery,
  useGetCoursesByCategoryQuery,
  useCompleteCourseMutation, // الآن هذا التصدير سيعمل في Card.jsx
  useSubmitQuizResultMutation, // سنستخدمه في صفحة QuizPage
  
} = coursesApi;
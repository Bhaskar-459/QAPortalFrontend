import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const VITE_API_URL = import.meta.env.VITE_API_URL;

const URL = `${VITE_API_URL}/api/`;

export const apiBase = createApi({
    reducerPath: 'apiBase',
    baseQuery: fetchBaseQuery({ baseUrl: URL , prepareHeaders : (headers) => {
        const token = localStorage.getItem("token")
        if(token){
            headers.set("token",token)
        }}
    }),
    tagTypes: ['User', 'QAThread'],
    endpoints: (builder) => ({
        getAllQuestions: builder.query<any, void>({
            query: () => 'QAThread',
            providesTags: ['QAThread'],
        }),
    }),
});

export const { useGetAllQuestionsQuery } = apiBase;
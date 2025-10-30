
import { apiBase } from './BaseApi';

const UserApi = apiBase.injectEndpoints({
    endpoints: (builder) => ({
        login: builder.mutation<any, { username: string; password: string }>({
            query: ({ username, password }) => ({
                url: `/Auth/login`,
                method: 'POST',
                body: { username, password },
            }),
        }),
        register: builder.mutation<any, { username: string; password: string; email: string }>({
            query: ({ username, password, email }) => ({
                url: `/Auth/register`,
                method: 'POST',
                body: { username, password, email },
            }),
        }),
        googleLogin: builder.mutation<any, { token: string }>({
            query: ({ token }) => ({
                url: `/Auth/google-login`,
                method: 'POST',
                body: { idToken : token },
            }),
        }),

        getUserDetails: builder.query<any, string>({
            query: () => ({
                url: `/User/GetUserDetails`,
            }),
            providesTags: ['User'],
        }),

        applyForAdmin: builder.mutation<any, void>({
            query: () => ({
                url: `/User/applyForAdmin`,
                method: 'PUT',
            }),
            invalidatesTags: ['User'],
        }),

        checkUserSubscription: builder.query<any, number>({
            query: (userId) => ({
                url: `/WebPush/CheckSubscription/${userId}`,
            }),
            providesTags: ['User'],
        }),

        applyForPostAccess: builder.mutation<any, void>({
            query: () => ({
                url: `/User/applyForPostAccess`,
                method: 'PUT',
            }),
            invalidatesTags: ['User'],
        }),
        getMyQuestions: builder.query<any, void>({
            query: () => ({
                url: `/User/GetMyQuestions`,
            }),
            providesTags: ['User'],
        }),
        getMyAnswers: builder.query<any, void>({
            query: () => ({
                url: `/User/GetMyAnswers`,
            }),
            providesTags: ['User'],
        }),

    })
});

export const { useGetUserDetailsQuery, useLoginMutation, useRegisterMutation, useApplyForAdminMutation, useApplyForPostAccessMutation , useGetMyQuestionsQuery, useGetMyAnswersQuery , useGoogleLoginMutation , useCheckUserSubscriptionQuery } = UserApi;

export default UserApi;

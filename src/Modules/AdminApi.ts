import { apiBase } from './BaseApi';
import { ApprovalStatus } from '../config/Enums';

const AdminApi = apiBase.injectEndpoints({
    endpoints: (builder) => ({

        getAllUsers : builder.query<any, void>({
            query: () => ({
                url: `/User/GetAllUsers/`,
            }),
            providesTags: ['User'],
        }),

        getPendingApprovalsForUser: builder.query<any, void>({
            query: () => ({
                url: `/User/GetPendingApprovalsForUsers/`,
            }),
            providesTags: ['User'],
        }),
        getPendingApprovalsForAdmin: builder.query<any, void>({
            query: () => ({
                url: `/User/GetPendingApprovalsForAdmins/`,
            }),
            providesTags: ['User'],
        }),
        getPendingApprovalsForPost: builder.query<any, void>({
            query: () => ({
                url: `/User/GetPendingApprovalsForPostAccess`,
            }),
            providesTags: ['User' , 'QAThread'],
        }),
        getPendingApprovalForQuestion: builder.query<any, void>({
            query: () => ({
                url: `/QAThread/GetAllPendingThreads`,
            }),
            providesTags: ['User' , 'QAThread'],
        }),

        postApproveQuestion: builder.mutation<any, { questionId: number, Status: ApprovalStatus, reason: string }>({
            query: ({ questionId, Status, reason }) => ({
                url: `/QAThread/approveReject/${questionId}`,
                method: 'POST',
                body: {
                    Status,
                    reason
                }
            }),
            invalidatesTags: ['User' , 'QAThread'],
        }),

        postApproveUser: builder.mutation<any, { userId: number, isApproved: boolean }>({
            query: ({ userId, isApproved}) => ({
                url: `/User/approveForUser/${userId}`,
                method: 'PUT',
                body: {
                    "isApproved": isApproved
                },
            }),
            invalidatesTags: ['User'],
        }),
        postApproveAdmin: builder.mutation<any, { userId: number, isApproved: boolean }>({
            query: ({ userId, isApproved }) => ({
                url: `/User/approveForAdmin/${userId}`,
                method: 'PUT',
                body: {
                    "isApproved": isApproved
                },
            }),
            invalidatesTags: ['User'],
        }),
        postApprovePost: builder.mutation<any, { userId: number, isApproved: boolean }>({
            query: ({ userId, isApproved }) => ({
                url: `/User/approveForPostAccess/${userId}`,
                method: 'PUT',
                body: {
                    "isApproved": isApproved
                },
            }),
            invalidatesTags: ['User' , 'QAThread'],
        }),
        DeleteUser: builder.mutation<any, { userId: number }>({
            query: ({ userId }) => ({
                url: `/User/DeleteUser/${userId}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['User'],
        }),

    }),


});

export const { useGetAllUsersQuery, useGetPendingApprovalsForUserQuery, useGetPendingApprovalsForAdminQuery, usePostApproveUserMutation, usePostApproveAdminMutation, usePostApprovePostMutation, useGetPendingApprovalsForPostQuery, useDeleteUserMutation , useGetPendingApprovalForQuestionQuery , usePostApproveQuestionMutation } = AdminApi;
export default AdminApi;


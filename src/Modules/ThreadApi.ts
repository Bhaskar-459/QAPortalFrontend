import { apiBase } from "./BaseApi";

interface GetThreadByIdQueryArgs {
    id:  number;
    token?: string;
}

const ThreadApi = apiBase.injectEndpoints({
    endpoints: (builder) => ({
        getThreadById: builder.query<any, GetThreadByIdQueryArgs>({
            query: ({ id }: GetThreadByIdQueryArgs) => ({
                url: `QAThread/GetAllAnswers/${id}`,
            }),
            providesTags: ['QAThread'],
        }),
        postAnswer: builder.mutation<any, { questionId: number; answer: string; ParentAnswerId?: number; token?: string }>({
            query: ({ questionId, answer , ParentAnswerId }) => ({
                url: `/QAThread/${questionId}/answer?parentAnswerId=${ParentAnswerId ?? ''}`,
                method: 'POST',
                body: { response: answer },
            }),
            invalidatesTags: ['QAThread'],
        }),
        postQuestion: builder.mutation<any, { question: string }>({
            query: ({ question }) => ({
                url: '/QAThread',
                method: 'POST',
                body: { question },
            }),
            invalidatesTags: ['QAThread'],
        }),
        EditQuestion: builder.mutation<any, { questionId: number; question: string; }>({
            query: ({ questionId, question}) => ({
                url: `/QAThread/EditQuestion/${questionId}`,
                method: 'PUT',
                body: { question },
            }),
            invalidatesTags: ['QAThread'],
        }),
        EditAnswer: builder.mutation<any, { answerId: number; answer: string}>({
            query: ({ answerId, answer }) => ({
                url: `/QAThread/EditAnswer/${answerId}`,
                method: 'PUT',
                body: { response: answer },
            }),
            invalidatesTags: ['QAThread'],
        }),
        EndThread : builder.mutation<any, number>({
            query: (id : number) => ({
                url: `/QAThread/EndThread/${id}`,
                method: 'PUT',
            }),
            invalidatesTags: ['QAThread'],
        }),
        DeleteQuestion: builder.mutation<any, number>({
            query: (id : number) => ({
                url: `/QAThread/DeleteThread/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['QAThread'],
        }),
        DeleteAnswer: builder.mutation<any, number>({
            query: (id : number) => ({
                url: `/QAThread/DeleteAnswer/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['QAThread'],
        }),
        GetCommentsByThreadId: builder.query<any, number>({
            query: (threadId: number) => ({
                url: `/QAThread/GetComments/${threadId}`,
            }),
            providesTags: ['QAThread'],
        }),
        PostUpDownVoteAnswer: builder.mutation<any, { answerId: number; isUpvote: boolean; token?: string }>({
            query: ({ answerId, isUpvote }) => ({
                url: `QAThread/VoteAnswer/${answerId}?isUpvote=${isUpvote}`,
                method: 'POST',
            }),
            invalidatesTags: ['QAThread'],
        }),



    }),
});
export const { useGetThreadByIdQuery, usePostAnswerMutation, usePostQuestionMutation, useEditAnswerMutation , useEditQuestionMutation , useEndThreadMutation , useDeleteQuestionMutation , useDeleteAnswerMutation , useGetCommentsByThreadIdQuery , usePostUpDownVoteAnswerMutation } = ThreadApi;

export default ThreadApi;

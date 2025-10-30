import { apiBase } from "./BaseApi";

const WebPushApi = apiBase.injectEndpoints({
    endpoints: (builder) => ({
        getVapidPublicKey: builder.query<any, void>({
            query: () => ({
                url: `/WebPush/public-key`,
            }),
        }),

        subscribeUser: builder.mutation<any, { subscription: {
            endpoint: string;
            expirationTime: string | null;
            keys: {
                p256dh: string;
                auth: string;
            };
        }; userId: string }>({
            query: ({ subscription, userId }) => ({
                url: `/WebPush/subscribe/${userId}`,
                method: 'POST',
                body: subscription,
            }),
        }),

        unsubscribeUser: builder.mutation<any, { endpoint: string; userId: string }>({
            query: ({ endpoint, userId }) => ({
                url: `/WebPush/UnsubscribeUser/${userId}`,
                method: 'POST',
                body: { endpoint },
            }),
        }),
        
    }),
});
export const {
    useGetVapidPublicKeyQuery,
    useSubscribeUserMutation,
    useUnsubscribeUserMutation,
} = WebPushApi;
import { configureStore } from '@reduxjs/toolkit';
import { apiBase } from './BaseApi';
import UserIdReducer from './UserIdSlice';
import UserWriteAccessReducer from './UserWriteAccessSlice';
import UserRoleReducer from './UserRoleSlice';



const store = configureStore({
    reducer: {
        UserId : UserIdReducer,
        UserRole : UserRoleReducer,
        UserWriteAccess : UserWriteAccessReducer,
        [apiBase.reducerPath]: apiBase.reducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(apiBase.middleware),
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
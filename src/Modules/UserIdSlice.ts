import { createSlice} from "@reduxjs/toolkit";

const initialState = {
    UserId: null,
};

const UserIdSlice = createSlice({
    name: "UserId",
    initialState,
    reducers: {
        setUserId: (state, action) => {
            state.UserId = action.payload;
        },
    },
});

export const { setUserId } = UserIdSlice.actions;
export default UserIdSlice.reducer;
export const selectUserId = (state: { UserId: { UserId: number | null; }; }) => state.UserId.UserId;
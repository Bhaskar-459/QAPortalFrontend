import { createSlice} from "@reduxjs/toolkit";
import { WriteAccess } from "../config/Enums";

const initialState = {
    WriteAccess: WriteAccess.ReadOnly,
};

const UserWriteAccessSlice = createSlice({
    name: "UserWriteAccess",
    initialState,
    reducers: {
        setUserWriteAccess: (state, action) => {
            state.WriteAccess = action.payload;
        },
    },
});

export const { setUserWriteAccess } = UserWriteAccessSlice.actions;
export default UserWriteAccessSlice.reducer;
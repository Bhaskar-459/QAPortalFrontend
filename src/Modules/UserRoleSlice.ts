import { createSlice} from "@reduxjs/toolkit";
import { UserRole } from "../config/Enums";

const initialState = {
    UserRole: UserRole.Unregistered,
};

const UserRoleSlice = createSlice({
    name: "UserRole",
    initialState,
    reducers: {
        setUserRole: (state, action) => {
            state.UserRole = action.payload;
        },
    },
});

export const { setUserRole } = UserRoleSlice.actions;
export default UserRoleSlice.reducer;
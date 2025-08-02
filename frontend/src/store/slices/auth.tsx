import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
	accessToken: string;
	isAuthenticated: boolean;
}

const initialState: AuthState = {
	accessToken: "",
	isAuthenticated: false,
};

const auth = createSlice({
	name: "auth",
	initialState,
	reducers: {
		setLogin(state, action: PayloadAction<AuthState>) {
			state.accessToken = action.payload.accessToken;
			state.isAuthenticated = action.payload.isAuthenticated;
		},

		setLogout(state) {
			state.accessToken = "";
			state.isAuthenticated = false;
		},
	},
});

export const { setLogin, setLogout } = auth.actions;
export default auth.reducer;

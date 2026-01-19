import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    isLoggedIn: false,
    role: null
  },
  reducers: {
    login: (state, action) => {
      state.isLoggedIn = true;
      state.role = action.payload;
    },
    logout: (state) => {
      state.isLoggedIn = false;
      state.role = null;
    }
  }
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;

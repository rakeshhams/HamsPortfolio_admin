// import { createSlice } from '@reduxjs/toolkit'

// const initialState = {
//   user: null,
//   isAuthenticated: false,
// }

// export const authSlice = createSlice({
//   name: 'auth',
//   initialState,
//   reducers: {
//     login: (state, action) => {
//       state.user = action.payload
//       state.isAuthenticated = true
//     },
//     logout: (state) => {
//       state.user = null
//       state.isAuthenticated = false
//     },
//   },
// })

// export const { login, logout } = authSlice.actions
// export default authSlice.reducer


import { createSlice } from "@reduxjs/toolkit";

const storedUser = JSON.parse(localStorage.getItem("user"));
const storedToken = localStorage.getItem("hams_token");

export const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: storedUser || null,
    isAuth: !!storedUser,
    token: storedToken || null,
    registrationData: null,
    initialUser: {},
  },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.isAuth = true;
      localStorage.setItem("user", JSON.stringify(action.payload));
    },
    setToken: (state, action) => {
      state.token = action.payload;
      localStorage.setItem("hams_token", action.payload);
    },
    logOut: (state) => {
      state.user = null;
      state.isAuth = false;
      state.token = null;
      localStorage.removeItem("user");
      localStorage.removeItem("hams_token");
    },
  },
});

export const { setUser, logOut, setToken } = authSlice.actions;
export default authSlice.reducer;


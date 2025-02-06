// import { configureStore } from '@reduxjs/toolkit'
// import layoutReducer from './slices/layoutSlice'
// import authReducer from './slices/authSlice'

// export const store = configureStore({
//   reducer: {
//     layout: layoutReducer,
//     auth: authReducer,
//   },
// })
import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "./rootReducer";
import { apiSlice } from "./slices/apiSlice";
// import { apiSlice } from "./api/apiSlice";

export const store = configureStore({
  reducer: {
    ...rootReducer,
    [apiSlice.reducerPath]: apiSlice.reducer
  },
  //devTools: false,
  middleware: (getDefaultMiddleware) => {
    const middleware = [...getDefaultMiddleware(),apiSlice.middleware];
    return middleware;
  },
});


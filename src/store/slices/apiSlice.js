import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { setToken, logOut } from "./authSlice";

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_HOST_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth?.token || localStorage.getItem("hams_token");
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

const baseQueryWithReauth = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  // Handle 401 Unauthorized errors
  if (result?.error?.status === 401) {
    const refreshToken = localStorage.getItem("refresh_token");
    if (refreshToken) {
      // Attempt to refresh the token
      const refreshResult = await baseQuery(
        {
          url: "/auth/refresh-token",
          method: "POST",
          body: { refresh_token: refreshToken },
        },
        api,
        extraOptions
      );

      if (refreshResult?.data) {
        // Store new tokens
        const newToken = refreshResult.data.tokens.access_token;
        const newRefreshToken = refreshResult.data.tokens.refresh_token;

        api.dispatch(setToken(newToken));
        localStorage.setItem("hams_token", newToken);
        localStorage.setItem("refresh_token", newRefreshToken);

        // Retry original request
        result = await baseQuery(args, api, extraOptions);
      } else {
        // Logout if refresh fails
        api.dispatch(logOut());
        return refreshResult;
      }
    } else {
      api.dispatch(logOut());
      return result;
    }
  }

  return result?.data ? result.data : result;
};

export const apiSlice = createApi({
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Admin"],
  reducerPath: "apiSliceAdmin",
  endpoints: (builder) => ({}),
});

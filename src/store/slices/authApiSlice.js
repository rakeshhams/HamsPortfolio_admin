import { apiSlice } from "./apiSlice";

export const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    registerUser: builder.mutation({
      query: (user) => ({
        url: "auth/web/user-registration/",
        method: "POST",
        body: user,
      }),
    }),
    login: builder.mutation({
      query: (data) => ({
        url: "auth/login",
        method: "POST",
        body: data,
      }),
    }),
    verifyOtp: builder.mutation({
      query: (data) => ({
        url: "otp/verification/verify/",
        method: "POST",
        body: data,
      }),
    }),
    changePassword: builder.mutation({
      query: (data) => ({
        url: "user-profile/change-password/",
        method: "POST",
        body: data,
        headers: {
          "Content-Type": "application/json",
        },
      }),
    }),
    googleLogin: builder.mutation({
      query: (data) => ({
        url: "auth/web/social-login/",
        method: "POST",
        body: data,
        headers: {
          "Content-Type": "application/json",
        },
      }),
    }),
    forgotPasswordRequest: builder.mutation({
      query: (email) => ({
        url: "auth/mobile/forgot-password-request/",
        method: "POST",
        body: { email },
      }),
    }),
    forgotPasswordVerify: builder.mutation({
      query: (data) => ({
        url: "auth/mobile/forgot-password-verify/",
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const {
  useRegisterUserMutation,
  useLoginMutation,
  useVerifyOtpMutation,
  useChangePasswordMutation,
  useGoogleLoginMutation,
  useForgotPasswordRequestMutation,
  useForgotPasswordVerifyMutation,
} = authApi;

import { apiSlice } from "./apiSlice";

export const commonApi = apiSlice.injectEndpoints({
    reducerPath: "commonSliceApi",
    tagTypes: ["LIST_API", "Menu"],
    endpoints: (builder) => ({
        getMenuItems: builder.query({
            query: () => ({
                url: "details",
                method: "GET",
            }),
            providesTags: ["Menu", "LIST_API"],
        }),
        getApiWithId: builder.query({
            query: ([url, id]) => ({
                url: `${url}/${id}`,
                method: "GET",
            }),
            providesTags: ["LIST_API"],
        }),
        getApi: builder.query({
            query: ({ url, params }) => {
                const queryObject = {
                    url,
                    method: "GET",
                };
                if (params) {
                    queryObject.params = params;
                }
                return queryObject;
            },
            providesTags: ["LIST_API"],
        }),
        postApi: builder.mutation({
            query: (data) => {
                return {
                    url: data.end_point,
                    method: "POST",
                    body: data.body,
                };
            },
            invalidatesTags: ["LIST_API"],
        }),
        updateApiJson: builder.mutation({
            query: (data) => ({
                url: data.end_point,
                method: "PUT",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data.body),
            }),
            invalidatesTags: ["LIST_API"],
        }),
        updateApi: builder.mutation({
            query: (data) => {
                data.body.append("_method", "PUT");
                return {
                    url: data.end_point,
                    method: "PUT",
                    body: data.body,
                };
            },
            invalidatesTags: ["LIST_API"],
        }),

        updateFormDataApi: builder.mutation({
            query: (data) => {
                return {
                    url: data.end_point,
                    method: "POST",
                    body: data.body,
                };
            },
            invalidatesTags: ["LIST_API"],
        }),
        deleteApi: builder.mutation({
            query: (data) => {
                data.body._method = "DELETE";
                return {
                    url: data.end_point,
                    method: "DELETE",
                    body: data.body,
                };
            },
            invalidatesTags: ["LIST_API"],
        }),
        patchApi: builder.mutation({
            query: ({ end_point, body }) => {
                const headers = body instanceof FormData ? {} : { 'Content-Type': 'application/json' };
                return {
                    url: end_point,
                    method: "PATCH",
                    headers,
                    body,
                };
            },
            invalidatesTags: ["LIST_API"],
        }),

        updatedPostNew: builder.mutation({
            query: (data) => {
                const formData = new FormData();
                formData.append("_method", "POST"); // Standardized for all updates

                // Append all data dynamically
                Object.entries(data.body).forEach(([key, value]) => {
                    if (value !== null) {
                        formData.append(key, value);
                    }
                });

                return {
                    url: data.end_point, // Use dynamic endpoint
                    method: "POST", // Laravel requires POST with _method=POST
                    body: formData,
                };
            },
            invalidatesTags: ["LIST_API"],
        }),

    }),
});

export const {
    useGetDivisionListQuery,
    useGetApiQuery,
    useGetApiWithIdQuery,
    useUpdateApiJsonMutation,
    usePostApiMutation,
    useUpdateApiMutation,
    useDeleteApiMutation,
    useGetMenuItemsQuery,
    usePatchApiMutation, // Export the new PATCH mutation hook
    useUpdatedPostNewMutation, // eee
} = commonApi;

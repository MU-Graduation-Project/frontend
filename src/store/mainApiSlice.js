import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const apiSlice = createApi({
  reducerPath: "api",

  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3000/api/v1",
    credentials: "include",
    paramsSerializer: (params) => {
      const searchParams = new URLSearchParams();

      Object.entries(params).forEach(([key, value]) => {
        if (value === undefined || value === null || value === "") return;

        if (Array.isArray(value)) {
          value.forEach((item) => {
            searchParams.append(key, item);
          });
        } else {
          searchParams.append(key, value);
        }
      });

      return searchParams.toString();
    },
    prepareHeaders: (headers, { getState, endpoint }) => {
      const { accessToken, refreshToken } = getState().auth;

      const token = endpoint === "checkAuth" ? refreshToken : accessToken;

      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }

      return headers;
    }
  }),

  tagTypes: [
    "User",
    "UserProfile",
    "ServiceProvider",
    "AdminServiceProviders",
    "Recommendations"
  ],

  endpoints: () => ({})
});

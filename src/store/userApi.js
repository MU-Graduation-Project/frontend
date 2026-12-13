import { apiSlice } from "./mainApiSlice";

export const userApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    CompleteEventGoerProfile: builder.mutation({
      query: (userData) => ({
        url: "/users/me",
        method: "PATCH",
        body: userData
      })
    }),
    GetInterests: builder.query({
      query: ({ q, page = 1, limit = 10 }) => ({
        url: "/interests",
        method: "GET",
        params: { q, page, limit }
      })
    }),
    GetMyUserData: builder.query({
      query: () => ({
        url: "/users/me",
        method: "GET"
      }),
      providesTags: ["UserProfile"]
    }),
    EditMyProfile: builder.mutation({
      query: (userData) => ({
        url: "/users/me",
        method: "PATCH",
        body: userData
      }),
      invalidatesTags: ["UserProfile"]
    }),
    GetEventsRecommndations: builder.query({
      query: ({ page = 0, limit = 9 } = {}) => ({
        url: "/events/for-you",
        method: "GET",
        params: {
          page,
          limit
        }
      }),
      providesTags: ["Recommendations"]
    }),
    GetEventDetails: builder.query({
      query: (id) => ({
        url: `/events/${id}`,
        method: "GET"
      }),
      providesTags: ["Recommendations"]
    }),
    AddEventToFavourites: builder.mutation({
      query: (id) => ({
        url: `/events/${id}/save`,
        method: "POST"
      }),
      invalidatesTags: ["User", "Recommendations"]
    }),
    DeleteEventFromFavourites: builder.mutation({
      query: (id) => ({
        url: `/events/${id}/save`,
        method: "DELETE"
      }),
      invalidatesTags: ["User", "Recommendations"]
    }),
    // GetEvents: builder.query({
    //   query: (filters) => ({
    //     url: "/events",
    //     method: "GET",
    //     params: filters
    //   })
    // })
    GetEvents: builder.query({
      query: (filters) => ({
        url: "/events",
        method: "GET",
        params: filters
      })
    }),
    GetEventTypes: builder.query({
      query: () => ({
        url: "/event-types",
        method: "GET"
      })
    }),
    GetTrendyEvents: builder.query({
      query: ({ page = 1, limit = 3 } = {}) => ({
        url: "/events/trending",
        method: "GET",
        params: { page, limit },
      })
    })
  })
});

export const {
  useCompleteEventGoerProfileMutation,
  useGetInterestsQuery,
  useGetMyUserDataQuery,
  useEditMyProfileMutation,
  useGetEventsRecommndationsQuery,
  useGetEventDetailsQuery,
  useAddEventToFavouritesMutation,
  useDeleteEventFromFavouritesMutation,
  useGetEventsQuery,
  useGetEventTypesQuery,
  useGetTrendyEventsQuery
} = userApi;

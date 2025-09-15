import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Define a service using a base URL and expected endpoints
export const strapiApi = createApi({
  reducerPath: 'strapiApi',
  baseQuery: fetchBaseQuery({ baseUrl: process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337/api' }),
  endpoints: (builder) => ({
    // Example endpoint to get all items of a certain type
    getItems: builder.query({
      query: (type) => `/${type}`,
    }),
    // Example endpoint to get a single item by id
    getItemById: builder.query({
      query: ({type, id}) => `/${type}/${id}`,
    }),
  }),
});

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { useGetItemsQuery, useGetItemByIdQuery } = strapiApi;

import { createApi, fetchBaseQuery, retry } from "@reduxjs/toolkit/query/react";
import { API_BASE_URL, API_ENDPOINTS } from "../../constants";

// Create a base query with retry logic for network errors
const baseQueryWithRetry = retry(
  fetchBaseQuery({
    baseUrl: API_BASE_URL,
    timeout: 10000, // 10 second timeout
  }),
  { maxRetries: 3 }
);

/**
 * Product API using RTK Query
 * Handles all product-related API calls with caching and revalidation
 */
export const productApi = createApi({
  reducerPath: "productApi",
  baseQuery: baseQueryWithRetry,
  tagTypes: ["Product", "Products"],
  // Refetch on window focus for data freshness
  refetchOnFocus: true,
  refetchOnReconnect: true,
  // Keep unused data for 5 minutes
  keepUnusedDataFor: 300,
  endpoints: (builder) => ({
    // Fetch all products
    getProducts: builder.query({
      query: () => API_ENDPOINTS.PRODUCTS,
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Product", id })),
              { type: "Products", id: "LIST" },
            ]
          : [{ type: "Products", id: "LIST" }],
    }),

    // Fetch single product by ID
    getProductById: builder.query({
      query: (id) => `${API_ENDPOINTS.PRODUCTS}/${id}`,
      providesTags: (result, error, id) => [{ type: "Product", id }],
    }),

    // Fetch all categories
    getCategories: builder.query({
      query: () => API_ENDPOINTS.CATEGORIES,
    }),

    // Update product
    updateProduct: builder.mutation({
      query: ({ id, ...patch }) => ({
        url: `${API_ENDPOINTS.PRODUCTS}/${id}`,
        method: "PUT",
        body: patch,
      }),
      // Optimistic update for better UX
      async onQueryStarted({ id, ...patch }, { dispatch, queryFulfilled }) {
        // Update the products list cache
        const patchResult = dispatch(
          productApi.util.updateQueryData("getProducts", undefined, (draft) => {
            const product = draft.find((p) => p.id === id);
            if (product) {
              Object.assign(product, patch);
            }
          })
        );

        // Update individual product cache
        const patchSingleResult = dispatch(
          productApi.util.updateQueryData("getProductById", id, (draft) => {
            Object.assign(draft, patch);
          })
        );

        try {
          await queryFulfilled;
        } catch {
          // Rollback on error
          patchResult.undo();
          patchSingleResult.undo();
        }
      },
    }),

    // Delete product
    deleteProduct: builder.mutation({
      query: (id) => ({
        url: `${API_ENDPOINTS.PRODUCTS}/${id}`,
        method: "DELETE",
      }),
      // Optimistic update - remove from cache immediately
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          productApi.util.updateQueryData("getProducts", undefined, (draft) => {
            const index = draft.findIndex((p) => p.id === id);
            if (index !== -1) {
              draft.splice(index, 1);
            }
          })
        );

        try {
          await queryFulfilled;
        } catch {
          // Rollback on error
          patchResult.undo();
        }
      },
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useGetCategoriesQuery,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productApi;

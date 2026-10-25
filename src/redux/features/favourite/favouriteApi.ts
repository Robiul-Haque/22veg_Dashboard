import { baseApi, type ApiResponse } from '../../api/baseApi';

export interface FavouriteSupplier {
  supplierId: string;
  name: string;
  rating: number;
  reviews: number;
}

export const favouriteApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getFavourites: builder.query<ApiResponse<FavouriteSupplier[]>, void>({
      query: () => ({
        url: '/favourites',
        method: 'GET',
      }),
      providesTags: ['Favourites'],
    }),

    getAllSuppliers: builder.query<ApiResponse<FavouriteSupplier[]>, void>({
      query: () => ({
        url: '/favourites/suppliers',
        method: 'GET',
      }),
      providesTags: ['Favourites'],
    }),

    addFavourite: builder.mutation<ApiResponse<any>, string>({
      query: (supplierId) => ({
        url: `/favourites/${supplierId}`,
        method: 'POST',
      }),
      invalidatesTags: ['Favourites'],
    }),

    removeFavourite: builder.mutation<ApiResponse<void>, string>({
      query: (supplierId) => ({
        url: `/favourites/${supplierId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Favourites'],
    }),
  }),
});

export const {
  useGetFavouritesQuery,
  useLazyGetFavouritesQuery,
  useGetAllSuppliersQuery,
  useLazyGetAllSuppliersQuery,
  useAddFavouriteMutation,
  useRemoveFavouriteMutation,
} = favouriteApi;

export default favouriteApi;

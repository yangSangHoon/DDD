import { baseApi } from '../../../app/api';
import type {
  UserProfile,
  UpdateProfileRequest,
  ChangePasswordRequest,
} from '../types';

export const userApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    getProfile: builder.query<UserProfile, void>({
      query: () => {
        console.log('🔵 [RTK Query] getProfile API 호출됨!');
        return '/users/me';
      },
      providesTags: ['User'],
    }),

    getUserById: builder.query<UserProfile, string>({
      query: id => `/users/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'User', id }],
    }),

    updateProfile: builder.mutation<UserProfile, UpdateProfileRequest>({
      query: body => {
        console.log('🟠 [RTK Query] updateProfile API 호출됨! → invalidatesTags: User');
        return {
          url: '/users/me',
          method: 'PATCH',
          body,
        };
      },
      invalidatesTags: ['User'],
    }),

    updateProfileImage: builder.mutation<UserProfile, FormData>({
      query: formData => ({
        url: '/users/me/profile-image',
        method: 'POST',
        body: formData,
        formData: true,
      }),
      invalidatesTags: ['User'],
    }),

    changePassword: builder.mutation<{ message: string }, ChangePasswordRequest>(
      {
        query: body => ({
          url: '/users/me/password',
          method: 'PUT',
          body,
        }),
      },
    ),

    deleteAccount: builder.mutation<void, void>({
      query: () => ({
        url: '/users/me',
        method: 'DELETE',
      }),
      invalidatesTags: ['User', 'Auth'],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetProfileQuery,
  useLazyGetProfileQuery,
  useGetUserByIdQuery,
  useUpdateProfileMutation,
  useUpdateProfileImageMutation,
  useChangePasswordMutation,
  useDeleteAccountMutation,
} = userApi;

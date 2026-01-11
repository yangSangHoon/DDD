/**
 * 게시글 API - RTK Query 태그 사용법 총정리
 *
 * 이 파일은 providesTags와 invalidatesTags의 다양한 사용법을 보여줍니다.
 */

import { baseApi } from '../../../app/api';
import { API_TAGS, createListTag, createListWithItemTags } from '../../../app/api/tags';
import type {
  Post,
  GetPostsParams,
  GetPostsResponse,
  CreatePostRequest,
  UpdatePostRequest,
  LikePostRequest,
} from '../types';

export const postApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    /**
     * ========================================
     * 1. 게시글 목록 조회 (함수형 태그 - 가장 복잡한 예시)
     * ========================================
     *
     * providesTags를 함수로 사용하면:
     * - result: API 응답 데이터
     * - error: 에러 객체
     * - arg: 호출 시 전달한 파라미터 { page, limit, category }
     */
    getPosts: builder.query<GetPostsResponse, GetPostsParams | void>({
      query: (params) => {
        console.log('🔵 [getPosts] API 호출, params:', params);

        // params가 없으면 기본 URL
        if (!params) return '/posts';

        // params가 있으면 쿼리스트링 생성
        const { page = 1, limit = 10, category } = params;
        let url = `/posts?page=${page}&limit=${limit}`;
        if (category) url += `&category=${category}`;
        return url;
      },

      // 함수형 providesTags - 응답 데이터 기반으로 태그 동적 생성
      providesTags: (result, error, arg) => {
        console.log('🏷️ [getPosts] providesTags 실행');
        console.log('   - result:', result ? `${result.posts.length}개 게시글` : 'null');
        console.log('   - arg:', arg);

        // API 실패 시 기본 LIST 태그만
        if (!result) {
          return [createListTag(API_TAGS.POST)];
        }

        // 성공 시: LIST 태그 + 각 게시글 개별 태그
        // 이렇게 하면 개별 게시글 수정 시 목록도 자동 갱신됨
        return createListWithItemTags(
          API_TAGS.POST,
          result.posts.map(post => post.id),
        );
        // 결과: [
        //   { type: 'Post', id: 'LIST' },
        //   { type: 'Post', id: '1' },
        //   { type: 'Post', id: '2' },
        //   ...
        // ]
      },
    }),

    /**
     * ========================================
     * 2. 게시글 상세 조회 (단일 파라미터)
     * ========================================
     *
     * 사용: useGetPostByIdQuery('123')
     * arg = '123'
     */
    getPostById: builder.query<Post, string>({
      query: (id) => {
        console.log('🔵 [getPostById] API 호출, id:', id);
        return `/posts/${id}`;
      },

      // 함수형 providesTags - 전달받은 id로 태그 생성
      providesTags: (result, error, id) => {
        console.log('🏷️ [getPostById] providesTags, id:', id);
        return [{ type: API_TAGS.POST, id }];
        // 결과: [{ type: 'Post', id: '123' }]
      },
    }),

    /**
     * ========================================
     * 3. 게시글 생성 (목록 캐시만 무효화)
     * ========================================
     *
     * 새 글 작성 후 목록만 갱신하면 됨
     */
    createPost: builder.mutation<Post, CreatePostRequest>({
      query: (body) => {
        console.log('🟠 [createPost] API 호출, body:', body);
        return {
          url: '/posts',
          method: 'POST',
          body,
        };
      },

      // 배열형 invalidatesTags - LIST 태그만 무효화
      invalidatesTags: [createListTag(API_TAGS.POST)],
      // 결과: [{ type: 'Post', id: 'LIST' }]
      // → getPosts 캐시만 삭제, getPostById 캐시는 유지
    }),

    /**
     * ========================================
     * 4. 게시글 수정 (해당 글 + 목록 무효화)
     * ========================================
     *
     * 사용: useUpdatePostMutation({ id: '123', title: '수정된 제목' })
     * arg = { id: '123', title: '수정된 제목' }
     */
    updatePost: builder.mutation<Post, UpdatePostRequest>({
      query: ({ id, ...body }) => {
        console.log('🟠 [updatePost] API 호출, id:', id, 'body:', body);
        return {
          url: `/posts/${id}`,
          method: 'PATCH',
          body,
        };
      },

      // 함수형 invalidatesTags - arg에서 id 추출해서 사용
      invalidatesTags: (result, error, { id }) => {
        console.log('🗑️ [updatePost] invalidatesTags, id:', id);
        return [
          { type: API_TAGS.POST, id },           // 해당 글 캐시 삭제
          { type: API_TAGS.POST, id: 'LIST' },   // 목록 캐시도 삭제 (제목 변경 반영)
        ];
        // → getPostById('123') 재호출
        // → getPosts() 재호출
      },
    }),

    /**
     * ========================================
     * 5. 게시글 삭제 (해당 글 + 목록 무효화)
     * ========================================
     *
     * 사용: useDeletePostMutation('123')
     * arg = '123'
     */
    deletePost: builder.mutation<void, string>({
      query: (id) => {
        console.log('🟠 [deletePost] API 호출, id:', id);
        return {
          url: `/posts/${id}`,
          method: 'DELETE',
        };
      },

      // 함수형 invalidatesTags - 단일 파라미터
      invalidatesTags: (result, error, id) => {
        console.log('🗑️ [deletePost] invalidatesTags, id:', id);
        return [
          { type: API_TAGS.POST, id },           // 삭제된 글 캐시 제거
          { type: API_TAGS.POST, id: 'LIST' },   // 목록 갱신 (글 개수 변경)
        ];
      },
    }),

    /**
     * ========================================
     * 6. 게시글 좋아요 (해당 글만 무효화)
     * ========================================
     *
     * 좋아요는 목록의 다른 데이터에 영향 없음
     * 해당 글만 갱신하면 됨
     */
    likePost: builder.mutation<Post, LikePostRequest>({
      query: ({ postId }) => {
        console.log('🟠 [likePost] API 호출, postId:', postId);
        return {
          url: `/posts/${postId}/like`,
          method: 'POST',
        };
      },

      // 함수형 invalidatesTags - 객체에서 postId 추출
      invalidatesTags: (result, error, { postId }) => {
        console.log('🗑️ [likePost] invalidatesTags, postId:', postId);
        return [{ type: API_TAGS.POST, id: postId }];
        // 해당 글만 무효화 (목록은 그대로)
        // 왜? 좋아요 수만 변경되고, 목록 순서/구성은 안 변하니까
      },
    }),
  }),
  overrideExisting: false,
});

// 자동 생성된 훅들 export
export const {
  // Query 훅
  useGetPostsQuery,           // 목록 조회
  useLazyGetPostsQuery,       // 목록 조회 (수동 트리거)
  useGetPostByIdQuery,        // 상세 조회
  useLazyGetPostByIdQuery,    // 상세 조회 (수동 트리거)

  // Mutation 훅
  useCreatePostMutation,      // 생성
  useUpdatePostMutation,      // 수정
  useDeletePostMutation,      // 삭제
  useLikePostMutation,        // 좋아요
} = postApi;

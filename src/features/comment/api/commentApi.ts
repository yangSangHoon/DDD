/**
 * 댓글 API - 2개 이상 파라미터 전달 예시
 *
 * 댓글은 게시글에 종속되므로 항상 postId + commentId 형태로 파라미터가 전달됩니다.
 * 이 파일은 객체로 여러 파라미터를 전달하는 방법을 보여줍니다.
 */

import { baseApi } from '../../../app/api';
import { API_TAGS, createListTag } from '../../../app/api/tags';
import type {
  Comment,
  GetCommentsParams,
  GetCommentParams,
  CreateCommentRequest,
  UpdateCommentRequest,
  DeleteCommentRequest,
  LikeCommentRequest,
} from '../types';

export const commentApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    /**
     * ========================================
     * 1. 댓글 목록 조회 (postId 필요)
     * ========================================
     *
     * 사용: useGetCommentsQuery({ postId: '1', page: 1, limit: 10 })
     * arg = { postId: '1', page: 1, limit: 10 }
     */
    getComments: builder.query<Comment[], GetCommentsParams>({
      query: ({ postId, page = 1, limit = 20 }) => {
        console.log('🔵 [getComments] API 호출');
        console.log('   - postId:', postId);
        console.log('   - page:', page, 'limit:', limit);
        return `/posts/${postId}/comments?page=${page}&limit=${limit}`;
      },

      // 함수형 providesTags - postId별로 다른 LIST 태그
      providesTags: (result, error, { postId }) => {
        console.log('🏷️ [getComments] providesTags, postId:', postId);

        if (!result) {
          // postId별로 구분된 LIST 태그
          return [{ type: API_TAGS.COMMENT, id: `LIST_${postId}` }];
        }

        return [
          { type: API_TAGS.COMMENT, id: `LIST_${postId}` },  // 해당 게시글의 댓글 목록
          ...result.map(comment => ({ type: API_TAGS.COMMENT, id: comment.id })),
        ];
        // 결과: [
        //   { type: 'Comment', id: 'LIST_1' },  // postId=1의 댓글 목록
        //   { type: 'Comment', id: '101' },     // 댓글 101
        //   { type: 'Comment', id: '102' },     // 댓글 102
        // ]
      },
    }),

    /**
     * ========================================
     * 2. 댓글 상세 조회 (postId + commentId)
     * ========================================
     *
     * 사용: useGetCommentQuery({ postId: '1', commentId: '101' })
     * arg = { postId: '1', commentId: '101' }
     */
    getComment: builder.query<Comment, GetCommentParams>({
      query: ({ postId, commentId }) => {
        console.log('🔵 [getComment] API 호출');
        console.log('   - postId:', postId);
        console.log('   - commentId:', commentId);
        return `/posts/${postId}/comments/${commentId}`;
      },

      // 객체 구조분해로 파라미터 받기
      providesTags: (result, error, { postId, commentId }) => {
        console.log('🏷️ [getComment] providesTags');
        console.log('   - postId:', postId);
        console.log('   - commentId:', commentId);
        return [{ type: API_TAGS.COMMENT, id: commentId }];
      },
    }),

    /**
     * ========================================
     * 3. 댓글 생성 (postId + content)
     * ========================================
     *
     * 사용: useCreateCommentMutation({ postId: '1', content: '좋은 글이네요!' })
     */
    createComment: builder.mutation<Comment, CreateCommentRequest>({
      query: ({ postId, content }) => {
        console.log('🟠 [createComment] API 호출');
        console.log('   - postId:', postId);
        console.log('   - content:', content);
        return {
          url: `/posts/${postId}/comments`,
          method: 'POST',
          body: { content },
        };
      },

      // 해당 게시글의 댓글 목록만 무효화
      invalidatesTags: (result, error, { postId }) => {
        console.log('🗑️ [createComment] invalidatesTags, postId:', postId);
        return [
          { type: API_TAGS.COMMENT, id: `LIST_${postId}` },  // 해당 게시글 댓글 목록
          { type: API_TAGS.POST, id: postId },               // 게시글도 갱신 (댓글 수 변경)
        ];
      },
    }),

    /**
     * ========================================
     * 4. 댓글 수정 (postId + commentId + content)
     * ========================================
     *
     * 사용: useUpdateCommentMutation({ postId: '1', commentId: '101', content: '수정된 내용' })
     */
    updateComment: builder.mutation<Comment, UpdateCommentRequest>({
      query: ({ postId, commentId, content }) => {
        console.log('🟠 [updateComment] API 호출');
        console.log('   - postId:', postId);
        console.log('   - commentId:', commentId);
        return {
          url: `/posts/${postId}/comments/${commentId}`,
          method: 'PATCH',
          body: { content },
        };
      },

      // 해당 댓글만 무효화 (목록은 선택적)
      invalidatesTags: (result, error, { postId, commentId }) => {
        console.log('🗑️ [updateComment] invalidatesTags');
        console.log('   - postId:', postId);
        console.log('   - commentId:', commentId);
        return [
          { type: API_TAGS.COMMENT, id: commentId },         // 해당 댓글
          { type: API_TAGS.COMMENT, id: `LIST_${postId}` },  // 목록도 갱신
        ];
      },
    }),

    /**
     * ========================================
     * 5. 댓글 삭제 (postId + commentId)
     * ========================================
     *
     * 사용: useDeleteCommentMutation({ postId: '1', commentId: '101' })
     */
    deleteComment: builder.mutation<void, DeleteCommentRequest>({
      query: ({ postId, commentId }) => {
        console.log('🟠 [deleteComment] API 호출');
        console.log('   - postId:', postId);
        console.log('   - commentId:', commentId);
        return {
          url: `/posts/${postId}/comments/${commentId}`,
          method: 'DELETE',
        };
      },

      invalidatesTags: (result, error, { postId, commentId }) => {
        console.log('🗑️ [deleteComment] invalidatesTags');
        return [
          { type: API_TAGS.COMMENT, id: commentId },         // 삭제된 댓글
          { type: API_TAGS.COMMENT, id: `LIST_${postId}` },  // 목록 갱신
          { type: API_TAGS.POST, id: postId },               // 게시글 갱신 (댓글 수 변경)
        ];
      },
    }),

    /**
     * ========================================
     * 6. 댓글 좋아요 (postId + commentId)
     * ========================================
     *
     * 사용: useLikeCommentMutation({ postId: '1', commentId: '101' })
     */
    likeComment: builder.mutation<Comment, LikeCommentRequest>({
      query: ({ postId, commentId }) => {
        console.log('🟠 [likeComment] API 호출');
        return {
          url: `/posts/${postId}/comments/${commentId}/like`,
          method: 'POST',
        };
      },

      // 좋아요는 해당 댓글만 갱신
      invalidatesTags: (result, error, { commentId }) => {
        console.log('🗑️ [likeComment] invalidatesTags, commentId:', commentId);
        return [{ type: API_TAGS.COMMENT, id: commentId }];
      },
    }),
  }),
  overrideExisting: false,
});

// 자동 생성된 훅들 export
export const {
  // Query 훅
  useGetCommentsQuery,        // 댓글 목록
  useLazyGetCommentsQuery,    // 댓글 목록 (수동)
  useGetCommentQuery,         // 댓글 상세
  useLazyGetCommentQuery,     // 댓글 상세 (수동)

  // Mutation 훅
  useCreateCommentMutation,   // 댓글 생성
  useUpdateCommentMutation,   // 댓글 수정
  useDeleteCommentMutation,   // 댓글 삭제
  useLikeCommentMutation,     // 댓글 좋아요
} = commentApi;

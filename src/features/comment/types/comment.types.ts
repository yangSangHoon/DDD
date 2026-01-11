/**
 * 댓글 관련 타입 정의
 *
 * 댓글은 게시글에 종속되므로 postId가 필요합니다.
 * 이 예시로 2개 이상의 파라미터 전달 방법을 보여줍니다.
 */

// 댓글 기본 타입
export interface Comment {
  id: string;
  postId: string;
  content: string;
  author: {
    id: string;
    name: string;
  };
  likes: number;
  createdAt: string;
  updatedAt: string;
}

// 댓글 목록 조회 파라미터 (2개 이상!)
export interface GetCommentsParams {
  postId: string;      // 필수: 어떤 게시글의 댓글인지
  page?: number;
  limit?: number;
}

// 댓글 상세 조회 파라미터 (2개!)
export interface GetCommentParams {
  postId: string;
  commentId: string;
}

// 댓글 생성 요청
export interface CreateCommentRequest {
  postId: string;
  content: string;
}

// 댓글 수정 요청
export interface UpdateCommentRequest {
  postId: string;
  commentId: string;
  content: string;
}

// 댓글 삭제 요청
export interface DeleteCommentRequest {
  postId: string;
  commentId: string;
}

// 댓글 좋아요 요청
export interface LikeCommentRequest {
  postId: string;
  commentId: string;
}

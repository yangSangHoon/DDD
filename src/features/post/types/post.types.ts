/**
 * 게시글 관련 타입 정의
 */

// 게시글 기본 타입
export interface Post {
  id: string;
  title: string;
  content: string;
  author: {
    id: string;
    name: string;
  };
  category: string;
  likes: number;
  commentCount: number;
  createdAt: string;
  updatedAt: string;
}

// 게시글 목록 조회 파라미터
export interface GetPostsParams {
  page?: number;
  limit?: number;
  category?: string;
}

// 게시글 목록 응답
export interface GetPostsResponse {
  posts: Post[];
  total: number;
  page: number;
  totalPages: number;
}

// 게시글 생성 요청
export interface CreatePostRequest {
  title: string;
  content: string;
  category: string;
}

// 게시글 수정 요청 (id 포함)
export interface UpdatePostRequest {
  id: string;
  title?: string;
  content?: string;
  category?: string;
}

// 게시글 좋아요 요청
export interface LikePostRequest {
  postId: string;
}

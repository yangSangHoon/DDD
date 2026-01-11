/**
 * API 태그 상수 - 중앙 관리
 *
 * 태그는 RTK Query의 캐시를 관리하는 라벨입니다.
 * - providesTags: 이 데이터는 X 태그야 (캐시에 라벨 붙이기)
 * - invalidatesTags: X 태그 캐시 지워 (캐시 무효화)
 */

export const API_TAGS = {
  // 인증 관련
  AUTH: 'Auth',

  // 사용자 관련
  USER: 'User',

  // 게시글 관련
  POST: 'Post',

  // 댓글 관련
  COMMENT: 'Comment',

  // 알림 관련
  NOTIFICATION: 'Notification',
} as const;

// 타입 추출 (자동완성 지원)
export type ApiTag = (typeof API_TAGS)[keyof typeof API_TAGS];

/**
 * 태그 헬퍼 함수들
 */

// 단일 태그 생성
// createTag('Post', '1') → { type: 'Post', id: '1' }
// createTag('Post') → 'Post'
export const createTag = (type: ApiTag, id?: string | number) =>
  id !== undefined ? { type, id: String(id) } : type;

// 목록 태그 생성 (LIST라는 특별한 id 사용)
// createListTag('Post') → { type: 'Post', id: 'LIST' }
export const createListTag = (type: ApiTag) => ({ type, id: 'LIST' });

// 목록 + 개별 아이템 태그 한번에 생성
// createListWithItemTags('Post', ['1', '2', '3'])
// → [{ type: 'Post', id: 'LIST' }, { type: 'Post', id: '1' }, { type: 'Post', id: '2' }, { type: 'Post', id: '3' }]
export const createListWithItemTags = (type: ApiTag, ids: (string | number)[]) => [
  createListTag(type),
  ...ids.map(id => ({ type, id: String(id) })),
];

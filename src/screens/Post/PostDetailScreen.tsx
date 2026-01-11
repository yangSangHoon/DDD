/**
 * 게시글 상세 화면 - RTK Query 태그 연동 확인
 *
 * 이 화면에서 확인할 수 있는 것:
 * 1. useGetPostByIdQuery(단일 파라미터) 사용법
 * 2. useGetCommentsQuery(복수 파라미터) 사용법
 * 3. 좋아요/수정 후 캐시 자동 갱신
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  useGetPostByIdQuery,
  useUpdatePostMutation,
  useLikePostMutation,
} from '../../features/post';
import {
  useGetCommentsQuery,
  useCreateCommentMutation,
  useDeleteCommentMutation,
} from '../../features/comment';

const PostDetailScreen = () => {
  const navigation = useNavigation();
  const route = useRoute<any>();
  const { postId } = route.params;

  const [newComment, setNewComment] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');

  // ========================================
  // Query 훅들 - 단일 vs 복수 파라미터 비교
  // ========================================

  // 1. 단일 파라미터: useGetPostByIdQuery(postId)
  const {
    data: post,
    isLoading: postLoading,
    isFetching: postFetching,
  } = useGetPostByIdQuery(postId);
  // → arg = '123' (문자열)
  // → providesTags: (result, error, id) => [{ type: 'Post', id }]

  // 2. 복수 파라미터: useGetCommentsQuery({ postId, page, limit })
  const {
    data: comments,
    isLoading: commentsLoading,
    isFetching: commentsFetching,
  } = useGetCommentsQuery({ postId, page: 1, limit: 20 });
  // → arg = { postId: '123', page: 1, limit: 20 } (객체)
  // → providesTags: (result, error, { postId }) => [{ type: 'Comment', id: `LIST_${postId}` }]

  // ========================================
  // Mutation 훅들
  // ========================================
  const [updatePost, { isLoading: updating }] = useUpdatePostMutation();
  const [likePost, { isLoading: liking }] = useLikePostMutation();
  const [createComment, { isLoading: commenting }] = useCreateCommentMutation();
  const [deleteComment] = useDeleteCommentMutation();

  // 좋아요 핸들러
  const handleLike = async () => {
    console.log('🟡 [PostDetailScreen] 좋아요 클릭');
    try {
      await likePost({ postId }).unwrap();
      console.log('🟢 좋아요 완료 → 해당 게시글만 캐시 갱신');
    } catch (e) {
      console.log('🔴 좋아요 실패 (API 없음)');
    }
  };

  // 수정 핸들러
  const handleUpdate = async () => {
    if (!editTitle.trim()) return;
    console.log('🟡 [PostDetailScreen] 수정 저장');
    try {
      await updatePost({ id: postId, title: editTitle }).unwrap();
      console.log('🟢 수정 완료 → 게시글 + 목록 캐시 갱신');
      setIsEditing(false);
    } catch (e) {
      console.log('🔴 수정 실패 (API 없음)');
      Alert.alert('데모', '콘솔에서 invalidatesTags 로그를 확인하세요!');
      setIsEditing(false);
    }
  };

  // 댓글 작성 핸들러
  const handleCreateComment = async () => {
    if (!newComment.trim()) return;
    console.log('🟡 [PostDetailScreen] 댓글 작성');
    try {
      await createComment({ postId, content: newComment }).unwrap();
      console.log('🟢 댓글 작성 완료 → 댓글 목록 + 게시글 캐시 갱신');
      setNewComment('');
    } catch (e) {
      console.log('🔴 댓글 작성 실패 (API 없음)');
    }
  };

  // 댓글 삭제 핸들러
  const handleDeleteComment = async (commentId: string) => {
    console.log('🟡 [PostDetailScreen] 댓글 삭제, commentId:', commentId);
    try {
      await deleteComment({ postId, commentId }).unwrap();
      console.log('🟢 댓글 삭제 완료');
    } catch (e) {
      console.log('🔴 댓글 삭제 실패 (API 없음)');
    }
  };

  if (postLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* 게시글 영역 */}
      <View style={styles.postSection}>
        <View style={styles.postHeader}>
          <Text style={styles.label}>게시글 상세</Text>
          <Text style={styles.tagInfo}>
            providesTags: [Post, id: '{postId}']
          </Text>
          {postFetching && <Text style={styles.fetching}>🔄</Text>}
        </View>

        {isEditing ? (
          <View style={styles.editForm}>
            <TextInput
              style={styles.editInput}
              value={editTitle}
              onChangeText={setEditTitle}
              placeholder="제목 수정"
            />
            <View style={styles.editButtons}>
              <Pressable style={styles.saveButton} onPress={handleUpdate}>
                <Text style={styles.buttonText}>
                  {updating ? '저장 중...' : '저장'}
                </Text>
              </Pressable>
              <Pressable
                style={styles.cancelButton}
                onPress={() => setIsEditing(false)}>
                <Text style={styles.cancelText}>취소</Text>
              </Pressable>
            </View>
          </View>
        ) : (
          <>
            <Text style={styles.postTitle}>{post?.title || '제목 없음'}</Text>
            <Text style={styles.postContent}>
              {post?.content || '내용 없음'}
            </Text>
            <Text style={styles.postMeta}>
              {post?.author?.name} · {post?.createdAt}
            </Text>
          </>
        )}

        <View style={styles.actions}>
          <Pressable
            style={[styles.actionButton, liking && styles.disabled]}
            onPress={handleLike}
            disabled={liking}>
            <Text style={styles.actionText}>
              ❤️ 좋아요 {post?.likes || 0}
            </Text>
          </Pressable>
          <Pressable
            style={styles.actionButton}
            onPress={() => {
              setEditTitle(post?.title || '');
              setIsEditing(true);
            }}>
            <Text style={styles.actionText}>✏️ 수정</Text>
          </Pressable>
        </View>
      </View>

      {/* 댓글 영역 */}
      <View style={styles.commentSection}>
        <View style={styles.commentHeader}>
          <Text style={styles.label}>댓글 ({comments?.length || 0})</Text>
          <Text style={styles.tagInfo}>
            providesTags: [Comment, id: 'LIST_{postId}']
          </Text>
          {commentsFetching && <Text style={styles.fetching}>🔄</Text>}
        </View>

        {/* 댓글 입력 */}
        <View style={styles.commentInput}>
          <TextInput
            style={styles.input}
            value={newComment}
            onChangeText={setNewComment}
            placeholder="댓글을 입력하세요"
          />
          <Pressable
            style={[styles.submitButton, commenting && styles.disabled]}
            onPress={handleCreateComment}
            disabled={commenting}>
            <Text style={styles.submitText}>
              {commenting ? '...' : '등록'}
            </Text>
          </Pressable>
        </View>

        {/* 댓글 목록 */}
        {commentsLoading ? (
          <ActivityIndicator style={{ marginTop: 20 }} />
        ) : (
          comments?.map(comment => (
            <View key={comment.id} style={styles.commentItem}>
              <View style={styles.commentContent}>
                <Text style={styles.commentAuthor}>{comment.author.name}</Text>
                <Text style={styles.commentText}>{comment.content}</Text>
              </View>
              <Pressable onPress={() => handleDeleteComment(comment.id)}>
                <Text style={styles.deleteText}>삭제</Text>
              </Pressable>
            </View>
          ))
        )}

        {!commentsLoading && comments?.length === 0 && (
          <Text style={styles.empty}>댓글이 없습니다</Text>
        )}
      </View>

      {/* 안내 박스 */}
      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>📋 파라미터 전달 방식</Text>
        <Text style={styles.infoText}>
          • 단일: useGetPostByIdQuery('{postId}'){'\n'}
          • 복수: useGetCommentsQuery({'{ postId, page, limit }'}){'\n'}
          {'\n'}
          콘솔에서 각 API 호출 로그를 확인하세요!
        </Text>
      </View>
    </ScrollView>
  );
};

export default PostDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  postSection: {
    backgroundColor: '#fff',
    padding: 16,
    margin: 16,
    borderRadius: 12,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  tagInfo: {
    fontSize: 10,
    color: '#007AFF',
    marginLeft: 8,
  },
  fetching: {
    marginLeft: 'auto',
  },
  postTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  postContent: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
    marginBottom: 12,
  },
  postMeta: {
    fontSize: 12,
    color: '#999',
  },
  actions: {
    flexDirection: 'row',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  actionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    marginRight: 8,
  },
  actionText: {
    fontSize: 14,
  },
  disabled: {
    opacity: 0.5,
  },
  editForm: {
    marginBottom: 12,
  },
  editInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 8,
  },
  editButtons: {
    flexDirection: 'row',
  },
  saveButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginRight: 8,
  },
  buttonText: {
    color: '#fff',
  },
  cancelButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  cancelText: {
    color: '#666',
  },
  commentSection: {
    backgroundColor: '#fff',
    padding: 16,
    marginHorizontal: 16,
    borderRadius: 12,
  },
  commentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  commentInput: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    marginRight: 8,
  },
  submitButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 8,
  },
  submitText: {
    color: '#fff',
  },
  commentItem: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  commentContent: {
    flex: 1,
  },
  commentAuthor: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
  },
  commentText: {
    fontSize: 14,
    marginTop: 4,
  },
  deleteText: {
    color: '#ff3b30',
    fontSize: 12,
  },
  empty: {
    textAlign: 'center',
    color: '#999',
    paddingVertical: 20,
  },
  infoBox: {
    backgroundColor: '#fff3cd',
    margin: 16,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ffc107',
  },
  infoTitle: {
    fontWeight: '600',
    marginBottom: 4,
  },
  infoText: {
    fontSize: 12,
    color: '#666',
    lineHeight: 18,
  },
});

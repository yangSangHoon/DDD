/**
 * 게시글 목록 화면 - RTK Query 사용 예시
 *
 * 이 화면에서 확인할 수 있는 것:
 * 1. useGetPostsQuery 사용법
 * 2. 캐시 자동 관리 (새로고침 없이 데이터 갱신)
 * 3. 콘솔 로그로 API 호출 시점 확인
 */

import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useGetPostsQuery, useDeletePostMutation } from '../../features/post';

const PostListScreen = () => {
  const navigation = useNavigation<any>();

  // 목록 조회 - 캐시된 데이터 자동 사용
  const {
    data,
    isLoading,
    isFetching,  // 백그라운드 갱신 중
    error,
    refetch,
  } = useGetPostsQuery({ page: 1, limit: 10 });

  // 삭제 mutation
  const [deletePost] = useDeletePostMutation();

  // 삭제 핸들러
  const handleDelete = async (postId: string) => {
    console.log('🟡 [PostListScreen] 삭제 버튼 클릭, postId:', postId);
    try {
      await deletePost(postId).unwrap();
      console.log('🟢 [PostListScreen] 삭제 완료 → 목록 자동 갱신됨');
      // invalidatesTags로 인해 자동으로 목록 재조회됨!
    } catch (e) {
      console.log('🔴 [PostListScreen] 삭제 실패 (API 없음)');
    }
  };

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>게시글 불러오는 중...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>게시글을 불러올 수 없습니다</Text>
        <Text style={styles.errorSubtext}>
          (API 서버가 없어서 정상입니다. 콘솔 로그를 확인하세요!)
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* 상태 표시 헤더 */}
      <View style={styles.header}>
        <Text style={styles.title}>게시글 목록</Text>
        <Text style={styles.subtitle}>
          providesTags: ['Post', 'LIST'] + 개별 ID
        </Text>
        {isFetching && (
          <View style={styles.fetchingBadge}>
            <Text style={styles.fetchingText}>🔄 갱신 중...</Text>
          </View>
        )}
      </View>

      {/* 게시글 목록 */}
      <FlatList
        data={data?.posts || []}
        keyExtractor={item => item.id}
        refreshControl={
          <RefreshControl refreshing={isFetching} onRefresh={refetch} />
        }
        renderItem={({ item }) => (
          <Pressable
            style={styles.postItem}
            onPress={() => navigation.navigate('PostDetailScreen', { postId: item.id })}>
            <View style={styles.postContent}>
              <Text style={styles.postTitle}>{item.title}</Text>
              <Text style={styles.postMeta}>
                {item.author.name} · 좋아요 {item.likes} · 댓글 {item.commentCount}
              </Text>
            </View>
            <Pressable
              style={styles.deleteButton}
              onPress={() => handleDelete(item.id)}>
              <Text style={styles.deleteButtonText}>삭제</Text>
            </Pressable>
          </Pressable>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text>게시글이 없습니다</Text>
          </View>
        }
      />

      {/* 글 작성 버튼 */}
      <Pressable
        style={styles.fab}
        onPress={() => navigation.navigate('PostCreateScreen')}>
        <Text style={styles.fabText}>+</Text>
      </Pressable>

      {/* 안내 박스 */}
      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>🔍 확인 방법</Text>
        <Text style={styles.infoText}>
          1. 콘솔에서 🔵 [getPosts] 로그 확인{'\n'}
          2. 게시글 클릭 → 상세 화면{'\n'}
          3. 수정/삭제 후 돌아오면 목록 자동 갱신
        </Text>
      </View>
    </View>
  );
};

export default PostListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    marginTop: 12,
    color: '#666',
  },
  errorText: {
    fontSize: 16,
    color: '#ff3b30',
    marginBottom: 8,
  },
  errorSubtext: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  header: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 12,
    color: '#007AFF',
    marginTop: 4,
  },
  fetchingBadge: {
    position: 'absolute',
    right: 16,
    top: 16,
    backgroundColor: '#007AFF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  fetchingText: {
    color: '#fff',
    fontSize: 12,
  },
  postItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    marginHorizontal: 16,
    marginTop: 8,
    borderRadius: 8,
  },
  postContent: {
    flex: 1,
  },
  postTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  postMeta: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  deleteButton: {
    backgroundColor: '#ff3b30',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 12,
  },
  empty: {
    padding: 40,
    alignItems: 'center',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 100,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  fabText: {
    fontSize: 24,
    color: '#fff',
  },
  infoBox: {
    backgroundColor: '#e6f7ff',
    margin: 16,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#91d5ff',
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

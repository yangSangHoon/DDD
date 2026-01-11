import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Pressable,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useGetProfileQuery } from '../../features/user';

const ProfileScreen = () => {
  const navigation = useNavigation<any>();
  const { data: profile, isLoading, error, isFetching } = useGetProfileQuery();

  // 디버깅: 컴포넌트 렌더링 확인
  useEffect(() => {
    console.log('🟢 [ProfileScreen] 렌더링됨, isFetching:', isFetching);
  }, [isFetching]);

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>프로필 불러오는 중...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>프로필을 불러올 수 없습니다</Text>
        <Text style={styles.errorSubtext}>
          (API 서버가 없어서 정상입니다. 콘솔 로그를 확인하세요!)
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* 재호출 표시 */}
      {isFetching && (
        <View style={styles.refetchingBanner}>
          <Text style={styles.refetchingText}>🔄 데이터 갱신 중...</Text>
        </View>
      )}

      <View style={styles.header}>
        <Text style={styles.title}>내 프로필</Text>
        <Text style={styles.subtitle}>
          providesTags: ['User'] 로 캐시됨
        </Text>
      </View>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {profile?.name?.charAt(0) || '?'}
          </Text>
        </View>
        <Text style={styles.name}>{profile?.name || '이름 없음'}</Text>
        <Text style={styles.email}>{profile?.email || '이메일 없음'}</Text>
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.infoTitle}>프로필 정보</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>ID</Text>
          <Text style={styles.infoValue}>{profile?.id || '-'}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>가입일</Text>
          <Text style={styles.infoValue}>{profile?.createdAt || '-'}</Text>
        </View>
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.editButton,
          pressed && styles.editButtonPressed,
        ]}
        onPress={() => navigation.navigate('EditProfileScreen', { profile })}>
        <Text style={styles.editButtonText}>프로필 수정</Text>
      </Pressable>

      <View style={styles.logBox}>
        <Text style={styles.logTitle}>📋 확인 방법</Text>
        <Text style={styles.logText}>
          1. Metro 콘솔에서 🔵 로그 확인{'\n'}
          2. "프로필 수정" 클릭{'\n'}
          3. 이름 변경 후 "저장"{'\n'}
          4. 돌아오면 🔵 로그가 다시 찍힘 = 자동 재호출!
        </Text>
      </View>
    </View>
  );
};

export default ProfileScreen;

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
  refetchingBanner: {
    backgroundColor: '#007AFF',
    padding: 8,
    alignItems: 'center',
  },
  refetchingText: {
    color: '#fff',
    fontSize: 12,
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  subtitle: {
    fontSize: 12,
    color: '#007AFF',
    marginTop: 4,
  },
  profileCard: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  name: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  email: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  infoSection: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 12,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoLabel: {
    color: '#666',
  },
  infoValue: {
    color: '#1a1a1a',
    fontWeight: '500',
  },
  editButton: {
    backgroundColor: '#007AFF',
    margin: 16,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  editButtonPressed: {
    backgroundColor: '#0056b3',
  },
  editButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  logBox: {
    backgroundColor: '#fffbe6',
    margin: 16,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ffe58f',
  },
  logTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  logText: {
    fontSize: 12,
    color: '#666',
    lineHeight: 20,
  },
});

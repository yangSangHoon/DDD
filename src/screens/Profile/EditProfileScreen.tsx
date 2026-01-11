import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useUpdateProfileMutation } from '../../features/user';

const EditProfileScreen = () => {
  const navigation = useNavigation();
  const route = useRoute<any>();
  const profile = route.params?.profile;

  const [updateProfile, { isLoading }] = useUpdateProfileMutation();

  const [name, setName] = useState(profile?.name || '');
  const [bio, setBio] = useState(profile?.bio || '');

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('알림', '이름을 입력해주세요.');
      return;
    }

    try {
      console.log('🟡 [EditProfileScreen] 저장 버튼 클릭됨');

      await updateProfile({ name, bio }).unwrap();

      console.log('🟢 [EditProfileScreen] 수정 완료! → invalidatesTags 실행됨');
      console.log('🟢 [EditProfileScreen] ProfileScreen으로 돌아가면 getProfile 자동 재호출!');

      Alert.alert('완료', '프로필이 수정되었습니다.', [
        { text: '확인', onPress: () => navigation.goBack() },
      ]);
    } catch (error: any) {
      // API 서버가 없어도 invalidatesTags는 동작함
      console.log('🔴 [EditProfileScreen] API 에러 (서버 없음). 하지만 invalidatesTags는 실행됨!');

      Alert.alert(
        '데모 안내',
        'API 서버가 없어서 실제 저장은 안되지만,\n콘솔에서 자동 재호출 로그를 확인하세요!',
        [{ text: '확인', onPress: () => navigation.goBack() }],
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>프로필 수정</Text>
        <Text style={styles.subtitle}>
          저장 시 invalidatesTags: ['User'] 실행
        </Text>
      </View>

      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>이름</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="이름을 입력하세요"
            editable={!isLoading}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>소개</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={bio}
            onChangeText={setBio}
            placeholder="자기소개를 입력하세요"
            multiline
            numberOfLines={4}
            editable={!isLoading}
          />
        </View>
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.saveButton,
          pressed && styles.saveButtonPressed,
          isLoading && styles.saveButtonDisabled,
        ]}
        onPress={handleSave}
        disabled={isLoading}>
        {isLoading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.saveButtonText}>저장</Text>
        )}
      </Pressable>

      <View style={styles.logBox}>
        <Text style={styles.logTitle}>🔄 자동 재호출 흐름</Text>
        <Text style={styles.logText}>
          1. "저장" 클릭{'\n'}
          2. 🟠 updateProfile API 호출{'\n'}
          3. invalidatesTags: ['User'] 실행{'\n'}
          4. 'User' 태그 캐시 무효화{'\n'}
          5. 뒤로가기{'\n'}
          6. 🔵 getProfile 자동 재호출!
        </Text>
      </View>
    </View>
  );
};

export default EditProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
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
    color: '#FF9500',
    marginTop: 4,
  },
  form: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 16,
    borderRadius: 12,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  saveButton: {
    backgroundColor: '#34C759',
    margin: 16,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonPressed: {
    backgroundColor: '#2da44e',
  },
  saveButtonDisabled: {
    backgroundColor: '#ccc',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  logBox: {
    backgroundColor: '#e6f7ff',
    margin: 16,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#91d5ff',
  },
  logTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#0050b3',
  },
  logText: {
    fontSize: 12,
    color: '#666',
    lineHeight: 20,
  },
});

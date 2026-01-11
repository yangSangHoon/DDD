import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      {/* ===== Header ===== */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Text style={styles.headerButton}>☰</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          [ 로그인-홈메인-tap3 ] 홈 화면입니다!
        </Text>

        <TouchableOpacity onPress={() => navigation.navigate('CameraScreen')}>
          <Text style={styles.headerButton}>📷</Text>
        </TouchableOpacity>
      </View>

      {/* ===== Main Buttons ===== */}
      <View style={styles.buttonGrid}>
        <HomeButton title="A" onPress={() => navigation.navigate('ATab')} />
        <HomeButton title="B" onPress={() => navigation.navigate('BScreen')} />
        <HomeButton title="E" onPress={() => navigation.navigate('ETab')} />
        <HomeButton title="F" onPress={() => navigation.navigate('FDrawer')} />
        <HomeButton
          title="👤 프로필"
          onPress={() => navigation.navigate('ProfileScreen')}
        />
        <HomeButton
          title="📝 게시글"
          onPress={() => navigation.navigate('PostListScreen')}
        />
      </View>
    </View>
  );
}

/* ===== 재사용 버튼 컴포넌트 ===== */
function HomeButton({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    height: 56,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },

  headerButton: {
    fontSize: 22,
  },

  buttonGrid: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
  },

  button: {
    width: '50%',
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },

  buttonText: {
    fontSize: 18,
    fontWeight: '500',
  },
});

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });

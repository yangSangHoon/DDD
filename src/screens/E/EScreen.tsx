import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const EScreen = () => {
  return (
    <View style={styles.container}>
      <Text>[ 로그인-홈버 ] E 화면입니다!</Text>
    </View>
  );
};

export default EScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

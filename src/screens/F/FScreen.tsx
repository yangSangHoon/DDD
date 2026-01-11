import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const FScreen = () => {
  return (
    <View style={styles.container}>
      <Text>[ 로그인-홈사 ] F 화면입니다!</Text>
    </View>
  );
};

export default FScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

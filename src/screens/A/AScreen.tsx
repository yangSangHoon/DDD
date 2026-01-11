import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const AScreen = () => {
  return (
    <View style={styles.container}>
      <Text>[ 로그인-홈버사 ] A 화면입니다!</Text>
    </View>
  );
};

export default AScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const BScreen = () => {
  return (
    <View style={styles.container}>
      <Text>[ 로그인-홈 ] B 화면입니다!</Text>
    </View>
  );
};

export default BScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

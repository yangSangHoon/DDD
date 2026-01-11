import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const DScreen = () => {
  return (
    <View style={styles.container}>
      <Text>[ 로그인-사 ] D 화면입니다!</Text>
    </View>
  );
};

export default DScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

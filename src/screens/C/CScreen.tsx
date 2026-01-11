import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const CScreen = () => {
  return (
    <View style={styles.container}>
      <Text>[ 로그인-버 ] C 화면입니다!</Text>
    </View>
  );
};

export default CScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const GScreen = () => {
  return (
    <View style={styles.container}>
      <Text>[ 로그인-버사 ] G 화면입니다!</Text>
    </View>
  );
};

export default GScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

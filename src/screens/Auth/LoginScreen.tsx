import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { CommonActions, useNavigation } from '@react-navigation/native';

const LoginScreen = () => {
  const navigation = useNavigation();

  const onLoginSuccess = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'ModalStack' }],
      }),
    );

    /*
    | 방식                  | 문제                    |
    | ------------------- | --------------------- |
    | `navigate('ModalStack')` | 뒤로 가기 시 Login으로 돌아감 ❌ |
    | `reset()`           | 로그인 화면 스택 제거 ✅        |
    */
  };

  return (
    <View style={styles.container}>
      <Text>로그인 화면입니다!</Text>
      <Button title={'로그인 '} onPress={onLoginSuccess} />
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    // backgroundColor: 'transparent',
    flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
  },
});

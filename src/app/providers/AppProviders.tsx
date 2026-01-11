import { ReactNode } from 'react';
import { Provider } from 'react-redux';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from '@react-navigation/native';
import { store } from '../store';

type Props = {
  children?: ReactNode;
};

export const AppProviders = ({ children }: Props) => {
  const isDarkMode = useColorScheme() === 'dark'; //확인필요_sjsjsj

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <NavigationContainer theme={isDarkMode ? DarkTheme : DefaultTheme}>
          <View style={styles.container}>
            <SafeAreaView style={styles.safeAreaView}>
              <StatusBar
                barStyle={isDarkMode ? 'light-content' : 'dark-content'}
              />
              {children}
            </SafeAreaView>
          </View>
        </NavigationContainer>
      </SafeAreaProvider>
    </Provider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: 'orange',
    // backgroundColor: '#fff',
    // backgroundColor: '#000',
  },
  safeAreaView: {
    flex: 1,
    // backgroundColor: '#fff',
    // backgroundColor: '#000',
  },
});

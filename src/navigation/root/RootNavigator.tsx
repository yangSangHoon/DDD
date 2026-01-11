import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ModalStackNavigator from '../modal/ModalStackNavigator';
import AuthStackNavigator from '../auth/AuthStackNavigator';

const Stack = createNativeStackNavigator();

export const RootNavigator = () => {
  // const isLoggedIn = true; // store / auth 상태

  return (
    <Stack.Navigator
      initialRouteName="AuthStack"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="AuthStack" component={AuthStackNavigator} />
      <Stack.Screen name="ModalStack" component={ModalStackNavigator} />

      {/* 
            {isLoggedIn ? (
          <Stack.Screen name="Main" component={MainDrawerNavigator} />
        ) : (
          <Stack.Screen name="AuthStack" component={AuthNavigator} />
        )}
      */}
    </Stack.Navigator>
  );
};

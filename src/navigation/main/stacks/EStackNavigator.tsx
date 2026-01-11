import { createNativeStackNavigator } from '@react-navigation/native-stack';

import EScreen from '../../../screens/E/EScreen';

const Stack = createNativeStackNavigator();

const EStackNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="E"
        component={EScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default EStackNavigator;

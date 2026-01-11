import { createNativeStackNavigator } from '@react-navigation/native-stack';

import BScreen from '../../../screens/B/BScreen';

const Stack = createNativeStackNavigator();

const BStackNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="B"
        component={BScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default BStackNavigator;

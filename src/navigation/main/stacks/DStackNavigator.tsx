import { createNativeStackNavigator } from '@react-navigation/native-stack';

import DScreen from '../../../screens/D/DScreen';

const Stack = createNativeStackNavigator();

const DStackNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="DScreen"
        component={DScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default DStackNavigator;

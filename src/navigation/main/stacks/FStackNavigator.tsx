import { createNativeStackNavigator } from '@react-navigation/native-stack';

import FScreen from '../../../screens/F/FScreen';

const Stack = createNativeStackNavigator();

const FStackNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="FScreen"
        component={FScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default FStackNavigator;

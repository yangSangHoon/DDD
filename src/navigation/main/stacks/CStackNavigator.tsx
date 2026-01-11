import { createNativeStackNavigator } from '@react-navigation/native-stack';

import CScreen from '../../../screens/C/CScreen';

const Stack = createNativeStackNavigator();

const CStackNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="C"
        component={CScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default CStackNavigator;

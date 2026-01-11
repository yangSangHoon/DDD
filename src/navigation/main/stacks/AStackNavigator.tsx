import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AScreen from '../../../screens/A/AScreen';

const Stack = createNativeStackNavigator();

const AStackNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="AScreen"
        component={AScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default AStackNavigator;

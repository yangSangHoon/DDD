import GScreen from '../../../screens/G/GScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

const GStackNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="G"
        component={GScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default GStackNavigator;

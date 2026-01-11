import BScreen from '../../../screens/B/BScreen';
import HomeScreen from '../../../screens/Home/HomeScreen';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

const HomeStackNavigator = () => {
  // Redux / Context / SecureStorage 사용
  // const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <Stack.Navigator
      initialRouteName="HomeScreen"
      screenOptions={{
        headerShown: false,
        // animation: 'none'
      }}
    >
      <Stack.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="BScreen"
        component={BScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default HomeStackNavigator;

// <Stack.Navigator screenOptions={{ headerShown: false }}>
//   {isLoggedIn ? (
//     <Stack.Screen name="HomeScreen">{() => <HomeScreen />}</Stack.Screen>
//   ) : (
//     <Stack.Screen name="LoginScreen">
//       {() => <LoginScreen onLogin={() => setIsLoggedIn(true)} />}
//     </Stack.Screen>
//   )}
// </Stack.Navigator>;

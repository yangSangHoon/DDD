import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { RouteProp } from '@react-navigation/native';

import HomeStackNavigator from './stacks/HomeStackNavigator';
import AStackNavigator from './stacks/AStackNavigator';
import CStackNavigator from './stacks/CStackNavigator';
import EStackNavigator from './stacks/EStackNavigator';
import GStackNavigator from './stacks/GStackNavigator';

const Tab = createBottomTabNavigator();

type TabsNavigatorProps = {
  route: RouteProp<{ params: { initialTab?: string } }, 'params'>;
};

/** 버텀탭 5개 */
export default function TabsNavigator({ route }: TabsNavigatorProps) {
  const initialTab = route.params?.initialTab || 'HomeTab';

  return (
    <Tab.Navigator
      initialRouteName={initialTab}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="ATab" component={AStackNavigator} />
      <Tab.Screen name="CTab" component={CStackNavigator} />
      <Tab.Screen name="HomeTab" component={HomeStackNavigator} />
      <Tab.Screen name="ETab" component={EStackNavigator} />
      <Tab.Screen name="GTab" component={GStackNavigator} />
    </Tab.Navigator>
  );
}

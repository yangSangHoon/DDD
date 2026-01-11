import BScreen from '../../../screens/B/BScreen';
import HomeScreen from '../../../screens/Home/HomeScreen';
import ProfileScreen from '../../../screens/Profile/ProfileScreen';
import EditProfileScreen from '../../../screens/Profile/EditProfileScreen';
import PostListScreen from '../../../screens/Post/PostListScreen';
import PostDetailScreen from '../../../screens/Post/PostDetailScreen';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

const HomeStackNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="HomeScreen"
      screenOptions={{
        headerShown: false,
      }}>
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
      <Stack.Screen
        name="ProfileScreen"
        component={ProfileScreen}
        options={{ headerShown: true, title: '프로필' }}
      />
      <Stack.Screen
        name="EditProfileScreen"
        component={EditProfileScreen}
        options={{ headerShown: true, title: '프로필 수정' }}
      />
      {/* 게시글 관련 화면 */}
      <Stack.Screen
        name="PostListScreen"
        component={PostListScreen}
        options={{ headerShown: true, title: '게시글 목록' }}
      />
      <Stack.Screen
        name="PostDetailScreen"
        component={PostDetailScreen}
        options={{ headerShown: true, title: '게시글 상세' }}
      />
    </Stack.Navigator>
  );
};

export default HomeStackNavigator;

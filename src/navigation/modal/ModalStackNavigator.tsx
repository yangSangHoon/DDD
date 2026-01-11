/*
앱 전체 어디서든, 기존 화면 흐름을 깨지 않고 위에 띄워야 하는 화면
즉, 기능은 전역이지만, 흐름은 독립적인 화면
*/

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DrawerNavigator from '../main/DrawerNavigator';
import CameraScreen from '../../screens/Camera/CameraScreen';

const Stack = createNativeStackNavigator();

export default function ModalStackNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Drawer"
      screenOptions={{ headerShown: false }}
    >
      {/* 로그인 후 진입하는 메인 영역 */}
      <Stack.Screen name="Drawer" component={DrawerNavigator} />

      {/* 글로벌 모달 */}
      <Stack.Screen
        name="CameraScreen"
        component={CameraScreen}
        options={{
          presentation: 'modal',
          /*
            | 옵션                 | 동작            |
            | ------------------ | ------------- |
            | `card`             | 일반 push (기본)  |
            | `modal`            | iOS modal 스타일 |
            | `fullScreenModal`  | 완전 덮기         |
            | `transparentModal` | 반투명           |
        */
        }}
      />
    </Stack.Navigator>
  );
}

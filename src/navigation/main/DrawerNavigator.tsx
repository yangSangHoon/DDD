import { createDrawerNavigator } from '@react-navigation/drawer';
import TabsNavigator from './TabsNavigator';
import DStackNavigator from './stacks/DStackNavigator';
import FStackNavigator from './stacks/FStackNavigator';

const Drawer = createDrawerNavigator();

/** 사이드메뉴 */
export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      initialRouteName="TabsDrawer"
      screenOptions={{ headerShown: false }}
    >
      {/* 홈화면 */}
      <Drawer.Screen name="TabsDrawer" component={TabsNavigator} />

      {/* 사이드메뉴 */}
      <Drawer.Screen
        name="ADrawer"
        component={TabsNavigator}
        initialParams={{ initialTab: 'ATab' }}
      />
      <Drawer.Screen name="DDrawer" component={DStackNavigator} />
      <Drawer.Screen name="FDrawer" component={FStackNavigator} />
      <Drawer.Screen
        name="GDrawer"
        component={TabsNavigator}
        initialParams={{ initialTab: 'GTab' }}
      />
    </Drawer.Navigator>
  );
}

//  로그인
// ㄴ홈화면
//      ㄴ버튼 6개_a,b,e,f
//           ㄴ버튼 6개 각각 스택폴더
//      ㄴ버텀탭5개_a,c,홈화면버튼,e,g
//      ㄴ사이드메뉴_a,d,f,g
// 그리고 모든화면에서 사용가능한 카메라 화면

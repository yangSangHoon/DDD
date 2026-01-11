import React from 'react';
import { enableScreens } from 'react-native-screens';

import { AppProviders } from './src/app/providers/AppProviders';
import { RootNavigator } from './src/navigation/root/RootNavigator';

enableScreens();

export default function App() {
  return (
    <AppProviders>
      <RootNavigator />
    </AppProviders>
  );
}

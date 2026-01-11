import React from 'react';
import { enableScreens } from 'react-native-screens';

import { AppProviders } from './src/app/providers/AppProviders';
import { RootNavigator } from './src/navigation/root/RootNavigator';
import { EnvBadge } from './src/components/common';

enableScreens();

export default function App() {
  return (
    <AppProviders>
      <RootNavigator />
      <EnvBadge />
    </AppProviders>
  );
}

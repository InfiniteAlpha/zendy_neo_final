import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import TabNavigator from './TabNavigator';

export default function RootNavigator() {
  return (
    <NavigationContainer>
      {/* Direct to TabNavigator (AppStack) */}
      <TabNavigator />
    </NavigationContainer>
  );
}
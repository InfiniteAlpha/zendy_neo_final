// Dependency import smoke test for React Navigation setup

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { enableScreens } from 'react-native-screens';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function SmokeTest() {
enableScreens();
return (
<SafeAreaProvider>
<GestureHandlerRootView style={{ flex: 1 }}>
<NavigationContainer>
{/* Test passed if no TypeScript or import errors */}
<></>
</NavigationContainer>
</GestureHandlerRootView>
</SafeAreaProvider>
);
}
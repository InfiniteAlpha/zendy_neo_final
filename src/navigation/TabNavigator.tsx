import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import DashboardScreen from '../screens/DashboardScreen';
import MeditateScreen from '../screens/MeditateScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ZenCirclesScreen from '../screens/ZenCirclesScreen';
import { useFeatureGating } from '../hooks/useFeatureGating'; // Hook to check premium status

const Tab = createBottomTabNavigator();

const TabNavigator: React.FC = () => {
  const { isPremium } = useFeatureGating();

  return (
    <Tab.Navigator>
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Meditate" component={MeditateScreen} />
      {isPremium ? (
        <Tab.Screen name="ZenCircles" component={ZenCirclesScreen} options={{ title: 'Social' }} />
      ) : null}
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default TabNavigator;
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { HomeScreen } from '../screens/HomeScreen';
import { SavedScreen } from '../screens/SavedScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { COLORS } from '../constants/theme';

const Tab = createBottomTabNavigator();

export const AppTabs = ({ user, onLogout }) => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: COLORS.orangeDeep,
      tabBarInactiveTintColor: '#888',
      tabBarLabelStyle: { fontWeight: '700' },
      tabBarIcon: ({ color, size }) => {
        const map = { Home: 'home', Saved: 'bookmark', Profile: 'person' };
        return <Ionicons name={map[route.name]} size={size} color={color} />;
      },
    })}
  >
    <Tab.Screen name="Home">{(props) => <HomeScreen {...props} user={user} />}</Tab.Screen>
    <Tab.Screen name="Saved">{(props) => <SavedScreen {...props} user={user} />}</Tab.Screen>
    <Tab.Screen name="Profile">
      {(props) => <ProfileScreen {...props} user={user} onLogout={onLogout} />}
    </Tab.Screen>
  </Tab.Navigator>
);

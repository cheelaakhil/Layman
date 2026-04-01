import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { WelcomeScreen } from '../screens/WelcomeScreen';
import { AuthScreen } from '../screens/AuthScreen';
import { ArticleDetailScreen } from '../screens/ArticleDetailScreen';
import { ChatScreen } from '../screens/ChatScreen';
import { AppTabs } from './AppTabs';

const Stack = createNativeStackNavigator();

export const RootNavigator = ({ user, loading, onLogin, onSignup, onLogout }) => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    {!user ? (
      <>
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Auth">
          {(props) => (
            <AuthScreen {...props} onLogin={onLogin} onSignup={onSignup} loading={loading} />
          )}
        </Stack.Screen>
      </>
    ) : (
      <Stack.Screen name="Tabs">
        {(props) => <AppTabs {...props} user={user} onLogout={onLogout} />}
      </Stack.Screen>
    )}
    <Stack.Screen name="ArticleDetail" component={ArticleDetailScreen} />
    <Stack.Screen name="Chat" component={ChatScreen} />
  </Stack.Navigator>
);

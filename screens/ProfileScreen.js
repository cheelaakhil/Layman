import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

export const ProfileScreen = ({ user, onLogout }) => {
  const handleLogout = async () => {
    try {
      await onLogout();
    } catch (error) {
      Alert.alert('Logout failed', error.message || 'Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Email</Text>
        <Text style={styles.email}>{user?.email || 'Unknown user'}</Text>
      </View>
      <Pressable style={styles.logout} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.cream,
    paddingTop: 60,
    paddingHorizontal: SPACING.md,
  },
  title: {
    fontSize: 30,
    fontWeight: '900',
    color: COLORS.textPrimary,
  },
  card: {
    marginTop: SPACING.lg,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: '#fff',
  },
  label: {
    color: COLORS.textSecondary,
    fontWeight: '700',
  },
  email: {
    marginTop: 6,
    fontSize: 16,
    color: COLORS.textPrimary,
    fontWeight: '700',
  },
  logout: {
    marginTop: SPACING.lg,
    backgroundColor: COLORS.orangeDeep,
    borderRadius: RADIUS.md,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutText: {
    color: COLORS.white,
    fontWeight: '800',
    fontSize: 16,
  },
});

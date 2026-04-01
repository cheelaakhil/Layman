import React, { useMemo, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

const validate = (email, password) => {
  if (!email.includes('@')) return 'Enter a valid email.';
  if (password.length < 6) return 'Password must be at least 6 characters.';
  return '';
};

export const AuthScreen = ({ onLogin, onSignup, loading }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState('login');
  const [working, setWorking] = useState(false);

  const cta = useMemo(() => (mode === 'login' ? 'Log In' : 'Sign Up'), [mode]);

  const submit = async () => {
    const error = validate(email.trim(), password);
    if (error) {
      Alert.alert('Invalid input', error);
      return;
    }

    try {
      setWorking(true);
      if (mode === 'login') {
        await onLogin(email.trim(), password);
      } else {
        await onSignup(email.trim(), password);
        Alert.alert('Check your inbox', 'Confirm your email, then log in.');
      }
    } catch (err) {
      Alert.alert('Auth error', err.message || 'Something went wrong.');
    } finally {
      setWorking(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Welcome back</Text>
      <Text style={styles.sub}>Sign in to personalize your simplified feed.</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Pressable style={styles.button} onPress={submit} disabled={working || loading}>
        {working || loading ? (
          <ActivityIndicator color={COLORS.white} />
        ) : (
          <Text style={styles.buttonText}>{cta}</Text>
        )}
      </Pressable>

      <Pressable onPress={() => setMode(mode === 'login' ? 'signup' : 'login')}>
        <Text style={styles.toggle}>
          {mode === 'login' ? 'Need an account? Sign up' : 'Already have an account? Log in'}
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.cream,
    paddingHorizontal: SPACING.lg,
    justifyContent: 'center',
  },
  header: {
    fontSize: 34,
    fontWeight: '900',
    color: COLORS.textPrimary,
  },
  sub: {
    marginTop: SPACING.xs,
    marginBottom: SPACING.xl,
    fontSize: 15,
    color: COLORS.textSecondary,
  },
  input: {
    height: 52,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  button: {
    height: 52,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.orangeDeep,
    marginTop: SPACING.sm,
  },
  buttonText: {
    color: COLORS.white,
    fontWeight: '800',
    fontSize: 16,
  },
  toggle: {
    marginTop: SPACING.md,
    textAlign: 'center',
    color: COLORS.orangeDeep,
    fontWeight: '700',
  },
});

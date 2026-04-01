import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SwipeToStart } from '../components/SwipeToStart';
import { COLORS, SPACING } from '../constants/theme';

export const WelcomeScreen = ({ navigation }) => (
  <LinearGradient colors={[COLORS.peach, COLORS.orange]} style={styles.container}>
    <View>
      <Text style={styles.title}>Layman</Text>
      <Text style={styles.subtitle}>
        Business, tech & startups{' '}
        <Text style={styles.highlight}>made simple</Text>
      </Text>
    </View>
    <SwipeToStart onComplete={() => navigation.navigate('Auth')} />
  </LinearGradient>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 160,
    paddingBottom: 80,
    paddingHorizontal: SPACING.lg,
  },
  title: {
    fontSize: 54,
    fontWeight: '900',
    color: COLORS.white,
    textAlign: 'center',
    letterSpacing: 1,
  },
  subtitle: {
    marginTop: SPACING.md,
    fontSize: 20,
    lineHeight: 30,
    textAlign: 'center',
    color: '#FFF4EA',
    fontWeight: '600',
  },
  highlight: {
    color: '#B84A00',
    fontWeight: '900',
  },
});

import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { RADIUS, SPACING } from '../constants/theme';

export const LoadingSkeleton = ({ count = 3 }) => {
  const fade = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(fade, { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.timing(fade, { toValue: 0.4, duration: 700, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [fade]);

  return (
    <View>
      {Array.from({ length: count }).map((_, i) => (
        <Animated.View key={i} style={[styles.row, { opacity: fade }]} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    height: 104,
    borderRadius: RADIUS.md,
    backgroundColor: '#F5E2D6',
    marginBottom: SPACING.sm,
  },
});

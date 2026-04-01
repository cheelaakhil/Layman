import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { COLORS, SPACING } from '../constants/theme';

export const TypingIndicator = () => {
  const dot1 = useRef(new Animated.Value(0.5)).current;
  const dot2 = useRef(new Animated.Value(0.5)).current;
  const dot3 = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    const createAnimation = (delay, dot) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(dot, { toValue: 1, duration: 300, useNativeDriver: true }),
          Animated.timing(dot, { toValue: 0.5, duration: 300, useNativeDriver: true }),
        ])
      );

    const anim1 = createAnimation(0, dot1);
    const anim2 = createAnimation(150, dot2);
    const anim3 = createAnimation(300, dot3);

    anim1.start();
    anim2.start();
    anim3.start();

    return () => {
      anim1.stop();
      anim2.stop();
      anim3.stop();
    };
  }, [dot1, dot2, dot3]);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.bubble, { opacity: dot1 }]}>
        <Text style={styles.dot}>•</Text>
      </Animated.View>
      <Animated.View style={[styles.bubble, { opacity: dot2 }]}>
        <Text style={styles.dot}>•</Text>
      </Animated.View>
      <Animated.View style={[styles.bubble, { opacity: dot3 }]}>
        <Text style={styles.dot}>•</Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFE6D5',
    borderRadius: 16,
    borderTopLeftRadius: 4,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    maxWidth: '82%',
  },
  bubble: {
    marginHorizontal: 3,
  },
  dot: {
    fontSize: 20,
    color: COLORS.orangeDeep,
    lineHeight: 20,
  },
});

import React, { useRef } from 'react';
import { Animated, PanResponder, StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS } from '../constants/theme';

export const SwipeToStart = ({ onComplete }) => {
  const pan = useRef(new Animated.Value(0)).current;
  const width = 250;
  const threshold = 180;

  const responder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 5,
      onPanResponderMove: (_, g) => {
        const x = Math.max(0, Math.min(g.dx, width - 60));
        pan.setValue(x);
      },
      onPanResponderRelease: (_, g) => {
        if (g.dx > threshold) {
          Animated.timing(pan, {
            toValue: width - 60,
            duration: 120,
            useNativeDriver: false,
          }).start(() => onComplete?.());
          return;
        }

        Animated.spring(pan, {
          toValue: 0,
          useNativeDriver: false,
        }).start();
      },
    })
  ).current;

  return (
    <View style={styles.track}>
      <Text style={styles.label}>Swipe to start</Text>
      <Animated.View style={[styles.thumb, { transform: [{ translateX: pan }] }]} {...responder.panHandlers}>
        <Text style={styles.arrow}>›</Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  track: {
    width: 250,
    height: 56,
    borderRadius: RADIUS.lg,
    backgroundColor: 'rgba(255,255,255,0.28)',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  label: {
    color: COLORS.white,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '700',
  },
  thumb: {
    position: 'absolute',
    left: 6,
    width: 48,
    height: 48,
    borderRadius: 18,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrow: {
    fontSize: 28,
    color: COLORS.orangeDeep,
    fontWeight: '800',
    marginTop: -2,
  },
});

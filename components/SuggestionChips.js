import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

export const SuggestionChips = ({ items, onSelect }) => (
  <View style={styles.container}>
    {items.map((chip) => (
      <Pressable key={chip} style={styles.chip} onPress={() => onSelect(chip)}>
        <Text style={styles.text} numberOfLines={1}>
          {chip}
        </Text>
      </Pressable>
    ))}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: SPACING.sm,
  },
  chip: {
    backgroundColor: '#FFE8DB',
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.md,
    paddingVertical: 10,
    marginRight: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  text: {
    color: COLORS.orangeDeep,
    fontWeight: '700',
    maxWidth: 170,
  },
});

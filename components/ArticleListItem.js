import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS, SHADOW, SPACING } from '../constants/theme';

export const ArticleListItem = ({ article, onPress }) => (
  <Pressable style={styles.container} onPress={onPress}>
    <Image source={{ uri: article.image }} style={styles.image} />
    <View style={styles.content}>
      <Text style={styles.title} numberOfLines={2}>
        {article.title}
      </Text>
    </View>
  </Pressable>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.md,
    padding: SPACING.sm,
    marginBottom: SPACING.sm,
    ...SHADOW.card,
  },
  image: {
    width: 88,
    height: 88,
    borderRadius: RADIUS.sm,
    backgroundColor: '#eee',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    marginLeft: SPACING.sm,
  },
  title: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
});

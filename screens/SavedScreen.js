import React from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { ArticleListItem } from '../components/ArticleListItem';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { useSavedArticles } from '../hooks/useSavedArticles';
import { COLORS, SPACING } from '../constants/theme';

export const SavedScreen = ({ navigation, user }) => {
  const { items, loading, error, search, setSearch } = useSavedArticles(user?.id);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Saved Articles</Text>
      <TextInput
        style={styles.search}
        placeholder="Search saved"
        value={search}
        onChangeText={setSearch}
      />

      <ScrollView contentContainerStyle={styles.content}>
        {loading ? (
          <LoadingSkeleton count={4} />
        ) : items.length ? (
          items.map((item) => (
            <ArticleListItem
              key={item.id}
              article={item}
              onPress={() => navigation.navigate('ArticleDetail', { article: item, userId: user?.id })}
            />
          ))
        ) : (
          <Text style={styles.empty}>{error || 'No saved stories yet.'}</Text>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.cream,
    paddingTop: 60,
  },
  title: {
    fontSize: 30,
    fontWeight: '900',
    color: COLORS.textPrimary,
    paddingHorizontal: SPACING.md,
  },
  search: {
    height: 48,
    marginHorizontal: SPACING.md,
    marginTop: SPACING.sm,
    borderRadius: 14,
    backgroundColor: '#fff',
    paddingHorizontal: SPACING.md,
  },
  content: {
    padding: SPACING.md,
    paddingBottom: 32,
  },
  empty: {
    marginTop: SPACING.lg,
    color: COLORS.textSecondary,
  },
});

import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FeaturedCarousel } from '../components/FeaturedCarousel';
import { ArticleListItem } from '../components/ArticleListItem';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { useNews } from '../hooks/useNews';
import { COLORS, SPACING } from '../constants/theme';

export const HomeScreen = ({ navigation, user }) => {
  const { featured, picks, loading, error, search, setSearch } = useNews();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Layman</Text>
        <Ionicons name="search" size={22} color={COLORS.textPrimary} />
      </View>

      <TextInput
        style={styles.search}
        placeholder="Search today’s stories"
        value={search}
        onChangeText={setSearch}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Featured</Text>
        {loading ? (
          <LoadingSkeleton count={1} />
        ) : featured.length ? (
          <FeaturedCarousel
            items={featured}
            onPressItem={(item) => navigation.navigate('ArticleDetail', { article: item, userId: user?.id })}
          />
        ) : (
          <Text style={styles.empty}>{error || 'No featured stories right now.'}</Text>
        )}

        <Text style={styles.sectionTitle}>Today’s Picks</Text>
        {loading ? (
          <LoadingSkeleton count={4} />
        ) : picks.length ? (
          picks.map((item) => (
            <ArticleListItem
              key={item.id}
              article={item}
              onPress={() => navigation.navigate('ArticleDetail', { article: item, userId: user?.id })}
            />
          ))
        ) : (
          <Text style={styles.empty}>{error || 'No picks found for your search.'}</Text>
        )}

        <Pressable style={styles.footerSpace} />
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
  },
  title: {
    fontSize: 34,
    fontWeight: '900',
    color: COLORS.textPrimary,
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
    paddingHorizontal: SPACING.md,
    paddingBottom: 24,
  },
  sectionTitle: {
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  empty: {
    color: COLORS.textSecondary,
    marginBottom: SPACING.lg,
  },
  footerSpace: {
    height: 60,
  },
});

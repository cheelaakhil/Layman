import React, { useEffect, useMemo, useState } from 'react';
import { Dimensions, FlatList, Image, Modal, Pressable, Share, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { WebView } from 'react-native-webview';
import { buildSwipeCards } from '../utils/articleCards';
import { isSaved, saveArticle, unsaveArticle } from '../services/savedService';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

const { width } = Dimensions.get('window');

export const ArticleDetailScreen = ({ route, navigation }) => {
  const article = route.params?.article;
  const userId = route.params?.userId;
  const cards = useMemo(() => buildSwipeCards(article), [article]);
  const [active, setActive] = useState(0);
  const [openWeb, setOpenWeb] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let mounted = true;
    if (!userId || !article?.url) return;
    isSaved(userId, article.url)
      .then((exists) => {
        if (mounted) setSaved(exists);
      })
      .catch(() => {
        if (mounted) setSaved(false);
      });

    return () => {
      mounted = false;
    };
  }, [article?.url, userId]);

  const onToggleSave = async () => {
    if (!userId || !article?.url) return;
    try {
      if (saved) {
        await unsaveArticle(userId, article.url);
        setSaved(false);
      } else {
        await saveArticle(userId, article);
        setSaved(true);
      }
    } catch (error) {
      // Keep UX responsive without breaking the detail screen.
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </Pressable>
        <View style={styles.actions}>
          <Pressable onPress={() => setOpenWeb(true)} style={styles.iconBtn}>
            <Ionicons name="open-outline" size={22} color={COLORS.textPrimary} />
          </Pressable>
          <Pressable style={styles.iconBtn} onPress={onToggleSave}>
            <Ionicons
              name={saved ? 'bookmark' : 'bookmark-outline'}
              size={22}
              color={saved ? COLORS.orangeDeep : COLORS.textPrimary}
            />
          </Pressable>
          <Pressable
            style={styles.iconBtn}
            onPress={() => Share.share({ message: article?.url || article?.fullTitle || article?.title || '' })}
          >
            <Ionicons name="share-social-outline" size={22} color={COLORS.textPrimary} />
          </Pressable>
        </View>
      </View>

      <FlatList
        ListHeaderComponent={
          <>
            <Text style={styles.headline} numberOfLines={2}>
              {article?.fullTitle || article?.title}
            </Text>
            <Image source={{ uri: article?.image }} style={styles.hero} />
          </>
        }
        data={cards}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={({ viewableItems }) => {
          if (viewableItems.length) setActive(viewableItems[0].index || 0);
        }}
        viewabilityConfig={{ itemVisiblePercentThreshold: 60 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <LinearGradient colors={['#FFF5EE', '#FFE5D2']} style={styles.cardBg}>
              <Text style={styles.cardText} numberOfLines={6}>
                {item.text}
              </Text>
            </LinearGradient>
          </View>
        )}
        ListFooterComponent={
          <View style={styles.bottomPad}>
            <View style={styles.dots}>
              {cards.map((item, idx) => (
                <View key={item.id} style={[styles.dot, idx === active && styles.dotActive]} />
              ))}
            </View>
          </View>
        }
      />

      <Pressable style={styles.askButton} onPress={() => navigation.navigate('Chat', { article })}>
        <Text style={styles.askText}>Ask Layman</Text>
      </Pressable>

      <Modal visible={openWeb} animationType="slide" onRequestClose={() => setOpenWeb(false)}>
        <View style={styles.webHeader}>
          <Pressable onPress={() => setOpenWeb(false)}>
            <Ionicons name="close" size={24} color={COLORS.textPrimary} />
          </Pressable>
          <Text style={styles.webTitle}>Original Article</Text>
          <View style={{ width: 24 }} />
        </View>
        <WebView source={{ uri: article?.url || 'https://newsdata.io' }} />
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.cream,
    paddingTop: 54,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
  },
  actions: {
    flexDirection: 'row',
  },
  iconBtn: {
    marginLeft: SPACING.sm,
  },
  headline: {
    marginHorizontal: SPACING.md,
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '900',
    color: COLORS.textPrimary,
    height: 68,
  },
  hero: {
    width,
    height: 240,
    marginTop: SPACING.sm,
    backgroundColor: '#eee',
  },
  card: {
    width,
    paddingHorizontal: SPACING.md,
    marginTop: SPACING.md,
  },
  cardBg: {
    borderRadius: RADIUS.lg,
    minHeight: 180,
    padding: SPACING.lg,
    justifyContent: 'center',
  },
  cardText: {
    fontSize: 18,
    lineHeight: 28,
    color: COLORS.textPrimary,
    fontWeight: '600',
    height: 168,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: SPACING.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EDC8AF',
    marginHorizontal: 4,
  },
  dotActive: {
    width: 18,
    backgroundColor: COLORS.orangeDeep,
  },
  askButton: {
    position: 'absolute',
    left: SPACING.md,
    right: SPACING.md,
    bottom: SPACING.lg,
    height: 52,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.orangeDeep,
    justifyContent: 'center',
    alignItems: 'center',
  },
  askText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '800',
  },
  bottomPad: {
    width,
    paddingBottom: 120,
  },
  webHeader: {
    height: 70,
    paddingHorizontal: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginTop: 28,
  },
  webTitle: {
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
});

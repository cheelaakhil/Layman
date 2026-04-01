import React, { useRef, useState } from 'react';
import { Dimensions, FlatList, ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 32;

export const FeaturedCarousel = ({ items, onPressItem }) => {
  const [index, setIndex] = useState(0);
  const viewConfig = useRef({ itemVisiblePercentThreshold: 70 }).current;

  return (
    <View>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        pagingEnabled
        snapToAlignment="start"
        onViewableItemsChanged={({ viewableItems }) => {
          if (viewableItems.length) {
            setIndex(viewableItems[0].index || 0);
          }
        }}
        viewabilityConfig={viewConfig}
        renderItem={({ item }) => (
          <Pressable onPress={() => onPressItem(item)} style={styles.card}>
            <ImageBackground source={{ uri: item.image }} style={styles.image} imageStyle={styles.imageRadius}>
              <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.8)']}
                style={styles.overlay}
              >
                <Text style={styles.headline} numberOfLines={2}>
                  {item.title}
                </Text>
              </LinearGradient>
            </ImageBackground>
          </Pressable>
        )}
      />
      <View style={styles.dots}>
        {items.map((item, i) => (
          <View key={item.id} style={[styles.dot, i === index && styles.dotActive]} />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    height: 220,
    marginRight: SPACING.md,
  },
  image: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  imageRadius: {
    borderRadius: RADIUS.lg,
  },
  overlay: {
    padding: SPACING.md,
    borderRadius: RADIUS.lg,
  },
  headline: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '800',
    lineHeight: 24,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFD7BF',
    marginHorizontal: 4,
  },
  dotActive: {
    width: 20,
    backgroundColor: COLORS.orange,
  },
});

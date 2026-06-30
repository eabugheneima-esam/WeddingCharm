import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { useApp } from '@/hooks/useApp';
import { useLanguage } from '@/hooks/useLanguage';

const { width } = Dimensions.get('window');
const COL_GAP = Spacing.sm;
const PADDING = Spacing.xl;
const COL_WIDTH = (width - PADDING * 2 - COL_GAP) / 2;

type FilterKey = 'all' | 'garden' | 'beach' | 'rustic' | 'floral' | 'romantic' | 'classic';
const FILTER_KEYS: FilterKey[] = ['all', 'garden', 'beach', 'rustic', 'floral', 'romantic', 'classic'];

// Map filter key to English tag names (data uses English tags)
const FILTER_EN_TAGS: Record<FilterKey, string> = {
  all: 'All',
  garden: 'Garden',
  beach: 'Beach',
  rustic: 'Rustic',
  floral: 'Floral',
  romantic: 'Romantic',
  classic: 'Classic',
};

export default function InspirationScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { inspirations, toggleLikeInspiration, toggleSaveInspiration } = useApp();
  const { t, isRTL } = useLanguage();
  const [activeFilterKey, setActiveFilterKey] = useState<FilterKey>('all');

  const filtered = activeFilterKey === 'all'
    ? inspirations
    : inspirations.filter(i => i.tags.includes(FILTER_EN_TAGS[activeFilterKey]));

  const leftColumn = filtered.filter((_, i) => i % 2 === 0);
  const rightColumn = filtered.filter((_, i) => i % 2 === 1);

  const renderColumn = (items: typeof filtered) => (
    <View style={{ flex: 1 }}>
      {items.map((item) => {
        const imgHeight = 120 + (parseInt(item.id) * 37 % 90);
        return (
          <Pressable
            key={item.id}
            style={({ pressed }) => [styles.inspirationCard, pressed && { opacity: 0.9 }]}
            onPress={() => router.push(`/inspiration/${item.id}` as any)}
          >
            <Image
              source={{ uri: item.image }}
              style={[styles.inspirationImage, { height: imgHeight }]}
              contentFit="cover"
              transition={200}
            />
            <View style={[styles.cardActions, isRTL && styles.rowReverse]}>
              <Pressable
                style={styles.actionBtn}
                onPress={() => toggleLikeInspiration(item.id)}
              >
                <MaterialIcons
                  name={item.liked ? 'favorite' : 'favorite-border'}
                  size={16}
                  color={item.liked ? Colors.primary : Colors.textMuted}
                />
                <Text style={styles.actionCount}>{item.likes}</Text>
              </Pressable>
              <Pressable
                style={styles.actionBtn}
                onPress={() => toggleSaveInspiration(item.id)}
              >
                <MaterialIcons
                  name={item.saved ? 'bookmark' : 'bookmark-border'}
                  size={16}
                  color={item.saved ? Colors.primary : Colors.textMuted}
                />
              </Pressable>
            </View>
            <Text style={[styles.cardTitle, isRTL && styles.rtlText]} numberOfLines={1}>{item.title}</Text>
            <View style={[styles.authorRow, isRTL && styles.rowReverse]}>
              <Image
                source={{ uri: item.authorAvatar }}
                style={styles.authorAvatar}
                contentFit="cover"
                transition={100}
              />
              <Text style={[styles.authorName, isRTL && styles.rtlText]} numberOfLines={1}>{item.author}</Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={[styles.header, isRTL && styles.rowReverse]}>
        <Text style={[styles.headerTitle, isRTL && styles.rtlText]}>{t.inspiration.title}</Text>
        <Pressable style={styles.iconBtn}>
          <MaterialIcons name="search" size={22} color={Colors.textPrimary} />
        </Pressable>
      </View>

      {/* Filter tags */}
      <View style={styles.filterWrapper}>
        <FlatList
          horizontal
          data={FILTER_KEYS}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[styles.filterScroll, isRTL && styles.filterScrollRTL]}
          renderItem={({ item }) => (
            <Pressable
              style={[styles.filterTag, activeFilterKey === item && styles.filterTagActive]}
              onPress={() => setActiveFilterKey(item)}
            >
              <Text style={[styles.filterTagText, activeFilterKey === item && styles.filterTagTextActive]}>
                {t.inspiration.filters[item]}
              </Text>
            </Pressable>
          )}
        />
      </View>

      {/* Masonry grid */}
      <FlatList
        data={[{ key: 'masonry' }]}
        keyExtractor={(item) => item.key}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.masonryContainer}
        renderItem={() => (
          <View style={[styles.masonryRow, isRTL && styles.rowReverse]}>
            {renderColumn(isRTL ? rightColumn : leftColumn)}
            <View style={{ width: COL_GAP }} />
            {renderColumn(isRTL ? leftColumn : rightColumn)}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.base,
    paddingTop: Spacing.sm,
  },
  rowReverse: {
    flexDirection: 'row-reverse',
  },
  rtlText: {
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  headerTitle: {
    fontSize: Typography.xxl,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: Radius.full,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.sm,
  },
  filterWrapper: {
    height: 48,
    marginBottom: Spacing.base,
  },
  filterScroll: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.sm,
    alignItems: 'center',
  },
  filterScrollRTL: {
    flexDirection: 'row-reverse',
  },
  filterTag: {
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.xs + 2,
    borderRadius: Radius.full,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterTagActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterTagText: {
    fontSize: Typography.sm,
    color: Colors.textSecondary,
    fontWeight: Typography.medium,
  },
  filterTagTextActive: {
    color: Colors.white,
  },
  masonryContainer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: 32,
  },
  masonryRow: {
    flexDirection: 'row',
  },
  inspirationCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    marginBottom: Spacing.sm,
    ...Shadow.sm,
  },
  inspirationImage: {
    width: '100%',
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingTop: Spacing.sm,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  actionCount: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    fontWeight: Typography.medium,
  },
  cardTitle: {
    fontSize: Typography.sm,
    fontWeight: Typography.semibold,
    color: Colors.textPrimary,
    paddingHorizontal: Spacing.sm,
    paddingTop: 4,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.sm,
    gap: 6,
  },
  authorAvatar: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  authorName: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    flex: 1,
  },
});

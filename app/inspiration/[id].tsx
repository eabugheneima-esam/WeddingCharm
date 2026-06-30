import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Colors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { useApp } from '@/hooks/useApp';
import { useLanguage } from '@/hooks/useLanguage';

const { width } = Dimensions.get('window');

export default function InspirationDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { inspirations, toggleLikeInspiration, toggleSaveInspiration } = useApp();
  const { t, isRTL } = useLanguage();

  const item = inspirations.find(i => i.id === id);

  if (!item) {
    return (
      <View style={styles.notFound}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backLink}>{t.common.goBack}</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero image */}
        <View style={styles.heroContainer}>
          <Image
            source={{ uri: item.image }}
            style={styles.heroImage}
            contentFit="cover"
            transition={300}
          />
          {/* Back */}
          <Pressable
            style={[styles.backBtn, { top: insets.top + 12 }, isRTL ? styles.backBtnRTL : undefined]}
            onPress={() => router.back()}
          >
            <MaterialIcons
              name={isRTL ? 'arrow-forward' : 'arrow-back'}
              size={22}
              color={Colors.textPrimary}
            />
          </Pressable>
          {/* Share */}
          <Pressable style={[styles.shareBtn, { top: insets.top + 12 }, isRTL ? styles.shareBtnRTL : undefined]}>
            <MaterialIcons name="share" size={20} color={Colors.textPrimary} />
          </Pressable>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Author */}
          <View style={[styles.authorRow, isRTL && styles.rowReverse]}>
            <Image
              source={{ uri: item.authorAvatar }}
              style={[styles.authorAvatar, isRTL ? { marginRight: 0, marginLeft: Spacing.sm } : undefined]}
              contentFit="cover"
              transition={100}
            />
            <View style={styles.authorInfo}>
              <Text style={[styles.authorName, isRTL && styles.rtlText]}>{item.author}</Text>
              <Text style={[styles.postedDate, isRTL && styles.rtlText]}>{t.inspiration.sharedInspiration}</Text>
            </View>
            <Pressable style={styles.followBtn}>
              <Text style={styles.followBtnText}>{t.common.follow}</Text>
            </Pressable>
          </View>

          {/* Title */}
          <Text style={[styles.title, isRTL && styles.rtlText]}>{item.title}</Text>

          {/* Tags */}
          <View style={[styles.tagsRow, isRTL && styles.rowReverse]}>
            {item.tags.map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>#{tag}</Text>
              </View>
            ))}
          </View>

          {/* Stats */}
          <View style={[styles.statsRow, isRTL && styles.rowReverse]}>
            <Pressable
              style={styles.statItem}
              onPress={() => toggleLikeInspiration(item.id)}
            >
              <MaterialIcons
                name={item.liked ? 'favorite' : 'favorite-border'}
                size={24}
                color={item.liked ? Colors.primary : Colors.textMuted}
              />
              <Text style={[styles.statCount, item.liked && { color: Colors.primary }]}>
                {item.likes}
              </Text>
              <Text style={styles.statLabel}>{t.common.loves}</Text>
            </Pressable>

            <View style={styles.statDivider} />

            <Pressable
              style={styles.statItem}
              onPress={() => toggleSaveInspiration(item.id)}
            >
              <MaterialIcons
                name={item.saved ? 'bookmark' : 'bookmark-border'}
                size={24}
                color={item.saved ? Colors.primary : Colors.textMuted}
              />
              <Text style={[styles.statCount, item.saved && { color: Colors.primary }]}>
                {item.saves}
              </Text>
              <Text style={styles.statLabel}>{t.common.saves}</Text>
            </Pressable>

            <View style={styles.statDivider} />

            <Pressable style={styles.statItem}>
              <MaterialIcons name="share" size={24} color={Colors.textMuted} />
              <Text style={styles.statCount}>{t.common.share}</Text>
              <Text style={styles.statLabel}>{''}</Text>
            </Pressable>
          </View>

          {/* Related inspirations */}
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>{t.inspiration.youMightLove}</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={[styles.relatedScroll, isRTL && styles.relatedScrollRTL]}
          >
            {inspirations
              .filter(i => i.id !== item.id)
              .slice(0, 4)
              .map((related) => (
                <Pressable
                  key={related.id}
                  style={({ pressed }) => [styles.relatedCard, pressed && { opacity: 0.9 }]}
                  onPress={() => router.replace(`/inspiration/${related.id}` as any)}
                >
                  <Image
                    source={{ uri: related.image }}
                    style={styles.relatedImage}
                    contentFit="cover"
                    transition={200}
                  />
                  <Text style={[styles.relatedTitle, isRTL && styles.rtlText]} numberOfLines={1}>{related.title}</Text>
                </Pressable>
              ))}
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backLink: {
    color: Colors.primary,
    fontSize: Typography.base,
  },
  heroContainer: {
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: 360,
  },
  backBtn: {
    position: 'absolute',
    left: 16,
    width: 40,
    height: 40,
    borderRadius: Radius.full,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.sm,
  },
  backBtnRTL: {
    left: undefined,
    right: 16,
  },
  shareBtn: {
    position: 'absolute',
    right: 16,
    width: 40,
    height: 40,
    borderRadius: Radius.full,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.sm,
  },
  shareBtnRTL: {
    right: undefined,
    left: 16,
  },
  content: {
    padding: Spacing.xl,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.base,
  },
  rowReverse: {
    flexDirection: 'row-reverse',
  },
  rtlText: {
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  authorAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: Spacing.sm,
  },
  authorInfo: {
    flex: 1,
  },
  authorName: {
    fontSize: Typography.base,
    fontWeight: Typography.semibold,
    color: Colors.textPrimary,
  },
  postedDate: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
  },
  followBtn: {
    borderWidth: 1.5,
    borderColor: Colors.primary,
    paddingHorizontal: Spacing.base,
    paddingVertical: 6,
    borderRadius: Radius.full,
  },
  followBtnText: {
    fontSize: Typography.sm,
    color: Colors.primary,
    fontWeight: Typography.semibold,
  },
  title: {
    fontSize: Typography.xxl,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.base,
    lineHeight: 32,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  tag: {
    backgroundColor: Colors.primaryLight + '30',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  tagText: {
    fontSize: Typography.sm,
    color: Colors.primary,
    fontWeight: Typography.medium,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing.base,
    marginBottom: Spacing.xl,
    ...Shadow.sm,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  statDivider: {
    width: 1,
    backgroundColor: Colors.divider,
    alignSelf: 'stretch',
    marginVertical: 4,
  },
  statCount: {
    fontSize: Typography.base,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
  },
  statLabel: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
  },
  sectionTitle: {
    fontSize: Typography.md,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.base,
  },
  relatedScroll: {
    gap: Spacing.base,
    paddingRight: Spacing.base,
  },
  relatedScrollRTL: {
    flexDirection: 'row-reverse',
    paddingRight: 0,
    paddingLeft: Spacing.base,
  },
  relatedCard: {
    width: 140,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    backgroundColor: Colors.surface,
    ...Shadow.sm,
  },
  relatedImage: {
    width: '100%',
    height: 110,
  },
  relatedTitle: {
    fontSize: Typography.xs,
    fontWeight: Typography.medium,
    color: Colors.textPrimary,
    padding: Spacing.sm,
  },
});

import React, { useState } from 'react';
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
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { useApp } from '@/hooks/useApp';
import { useLanguage } from '@/hooks/useLanguage';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { vendors, inspirations, weddingDate, coupleNames, toggleSaveVendor } = useApp();
  const { t, isRTL, language, toggleLanguage } = useLanguage();

  const featuredVendors = vendors.slice(0, 4);
  const featuredInspirations = inspirations.slice(0, 3);

  const weddingDay = new Date('2026-06-14');
  const today = new Date();
  const daysLeft = Math.ceil((weddingDay.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  const dir = isRTL ? 'rtl' : 'ltr';

  const quickActions = [
    { icon: 'store', label: t.home.quickActions.vendors, route: '/(tabs)/vendors' },
    { icon: 'favorite', label: t.home.quickActions.inspire, route: '/(tabs)/inspiration' },
    { icon: 'people', label: t.home.quickActions.community, route: '/(tabs)/community' },
    { icon: 'checklist', label: t.home.quickActions.planner, route: '/(tabs)/planner' },
  ];

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      {/* Header */}
      <View style={[styles.header, isRTL && styles.rowReverse]}>
        <View>
          <Text style={[styles.greeting, isRTL && styles.rtlText]}>{t.home.greeting}</Text>
          <Text style={[styles.coupleNames, isRTL && styles.rtlText]}>{coupleNames}</Text>
        </View>
        <View style={[styles.headerRight, isRTL && styles.rowReverse]}>
          <Pressable style={styles.langBtn} onPress={toggleLanguage}>
            <MaterialIcons name="language" size={16} color={Colors.textSecondary} />
            <Text style={styles.langBtnText}>{language === 'en' ? 'عربي' : 'EN'}</Text>
          </Pressable>
          <Pressable style={styles.notifBtn}>
            <MaterialIcons name="notifications-none" size={24} color={Colors.textPrimary} />
            <View style={styles.notifBadge} />
          </Pressable>
        </View>
      </View>

      {/* Countdown card */}
      <View style={[styles.countdownCard, isRTL && styles.rowReverse]}>
        <View style={styles.countdownLeft}>
          <Text style={styles.countdownNumber}>{daysLeft}</Text>
          <Text style={styles.countdownLabel}>{t.home.daysToGo}</Text>
        </View>
        <View style={styles.countdownDivider} />
        <View style={styles.countdownRight}>
          <MaterialIcons name="favorite" size={20} color={Colors.primary} />
          <Text style={styles.countdownDate}>{weddingDate}</Text>
          <Text style={styles.countdownSublabel}>{t.home.yourWeddingDay}</Text>
        </View>
      </View>

      {/* Quick actions */}
      <View style={[styles.quickActions, isRTL && styles.rowReverse]}>
        {quickActions.map((action) => (
          <Pressable
            key={action.label}
            style={({ pressed }) => [styles.quickAction, pressed && { opacity: 0.75 }]}
            onPress={() => router.push(action.route as any)}
          >
            <View style={styles.quickActionIcon}>
              <MaterialIcons name={action.icon as any} size={22} color={Colors.primary} />
            </View>
            <Text style={[styles.quickActionLabel, isRTL && styles.rtlText]}>{action.label}</Text>
          </Pressable>
        ))}
      </View>

      {/* Featured Vendors */}
      <View style={styles.section}>
        <View style={[styles.sectionHeader, isRTL && styles.rowReverse]}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>{t.home.featuredVendors}</Text>
          <Pressable onPress={() => router.push('/(tabs)/vendors' as any)}>
            <Text style={styles.seeAll}>{t.common.seeAll}</Text>
          </Pressable>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[styles.horizontalScroll, isRTL && styles.horizontalScrollRTL]}
        >
          {featuredVendors.map((vendor) => (
            <Pressable
              key={vendor.id}
              style={({ pressed }) => [styles.vendorCard, pressed && { opacity: 0.9 }]}
              onPress={() => router.push(`/vendor/${vendor.id}` as any)}
            >
              <Image
                source={{ uri: vendor.image }}
                style={styles.vendorCardImage}
                contentFit="cover"
                transition={200}
              />
              <Pressable
                style={[styles.vendorSaveBtn, isRTL ? styles.vendorSaveBtnRTL : undefined]}
                onPress={() => toggleSaveVendor(vendor.id)}
              >
                <MaterialIcons
                  name={vendor.saved ? 'bookmark' : 'bookmark-border'}
                  size={18}
                  color={vendor.saved ? Colors.primary : Colors.white}
                />
              </Pressable>
              <View style={styles.vendorCardInfo}>
                <Text style={[styles.vendorCardName, isRTL && styles.rtlText]} numberOfLines={1}>{vendor.name}</Text>
                <View style={[styles.vendorCardMeta, isRTL && styles.rowReverse]}>
                  <MaterialIcons name="star" size={12} color={Colors.warning} />
                  <Text style={styles.vendorCardRating}>{vendor.rating}</Text>
                  <Text style={styles.vendorCardCategory}>• {vendor.category}</Text>
                </View>
                <Text style={[styles.vendorCardPrice, isRTL && styles.rtlText]}>{vendor.price}</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {/* Inspiration */}
      <View style={styles.section}>
        <View style={[styles.sectionHeader, isRTL && styles.rowReverse]}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>{t.home.weddingInspiration}</Text>
          <Pressable onPress={() => router.push('/(tabs)/inspiration' as any)}>
            <Text style={styles.seeAll}>{t.common.seeAll}</Text>
          </Pressable>
        </View>
        <View style={[styles.inspirationGrid, isRTL && styles.rowReverse]}>
          {featuredInspirations.map((item, index) => (
            <Pressable
              key={item.id}
              style={({ pressed }) => [
                styles.inspirationItem,
                index === 0 && styles.inspirationLarge,
                pressed && { opacity: 0.9 },
              ]}
              onPress={() => router.push(`/inspiration/${item.id}` as any)}
            >
              <Image
                source={{ uri: item.image }}
                style={styles.inspirationImage}
                contentFit="cover"
                transition={200}
              />
              <View style={styles.inspirationOverlay}>
                <Text style={[styles.inspirationTitle, isRTL && styles.rtlText]} numberOfLines={1}>{item.title}</Text>
                <View style={[styles.inspirationStats, isRTL && styles.rowReverse]}>
                  <MaterialIcons name="favorite" size={12} color={Colors.white} />
                  <Text style={styles.inspirationStatText}>{item.likes}</Text>
                </View>
              </View>
            </Pressable>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const cardWidth = (width - Spacing.xl * 2 - Spacing.base) / 2.2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.base,
    paddingBottom: Spacing.lg,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  rowReverse: {
    flexDirection: 'row-reverse',
  },
  rtlText: {
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  greeting: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    fontWeight: Typography.medium,
    marginBottom: 2,
  },
  coupleNames: {
    fontSize: Typography.xxl,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
  },
  langBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.surfaceAlt,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  langBtnText: {
    fontSize: Typography.xs,
    color: Colors.textSecondary,
    fontWeight: Typography.semibold,
  },
  notifBtn: {
    width: 44,
    height: 44,
    borderRadius: Radius.full,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.sm,
  },
  notifBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
    borderWidth: 1.5,
    borderColor: Colors.background,
  },
  countdownCard: {
    marginHorizontal: Spacing.xl,
    backgroundColor: Colors.primary,
    borderRadius: Radius.xl,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.xl,
    ...Shadow.md,
  },
  countdownLeft: {
    alignItems: 'center',
    flex: 1,
  },
  countdownNumber: {
    fontSize: 48,
    fontWeight: Typography.bold,
    color: Colors.white,
    lineHeight: 54,
  },
  countdownLabel: {
    fontSize: Typography.sm,
    color: 'rgba(255,255,255,0.75)',
    fontWeight: Typography.medium,
    marginTop: 2,
    textAlign: 'center',
  },
  countdownDivider: {
    width: 1,
    height: 60,
    backgroundColor: 'rgba(255,255,255,0.25)',
    marginHorizontal: Spacing.lg,
  },
  countdownRight: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  countdownDate: {
    fontSize: Typography.base,
    fontWeight: Typography.semibold,
    color: Colors.white,
    textAlign: 'center',
  },
  countdownSublabel: {
    fontSize: Typography.xs,
    color: 'rgba(255,255,255,0.75)',
    textAlign: 'center',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  quickAction: {
    alignItems: 'center',
    gap: 8,
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: Radius.lg,
    backgroundColor: Colors.primaryLight + '40',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionLabel: {
    fontSize: Typography.xs,
    color: Colors.textSecondary,
    fontWeight: Typography.medium,
    textAlign: 'center',
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.base,
  },
  sectionTitle: {
    fontSize: Typography.md,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
  },
  seeAll: {
    fontSize: Typography.sm,
    color: Colors.primary,
    fontWeight: Typography.medium,
  },
  horizontalScroll: {
    paddingLeft: Spacing.xl,
    paddingRight: Spacing.base,
    gap: Spacing.base,
  },
  horizontalScrollRTL: {
    paddingLeft: Spacing.base,
    paddingRight: Spacing.xl,
  },
  vendorCard: {
    width: cardWidth,
    borderRadius: Radius.lg,
    backgroundColor: Colors.surface,
    overflow: 'hidden',
    ...Shadow.sm,
  },
  vendorCardImage: {
    width: '100%',
    height: 130,
  },
  vendorSaveBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: Radius.full,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  vendorSaveBtnRTL: {
    right: undefined,
    left: 8,
  },
  vendorCardInfo: {
    padding: Spacing.sm,
  },
  vendorCardName: {
    fontSize: Typography.sm,
    fontWeight: Typography.semibold,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  vendorCardMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginBottom: 4,
  },
  vendorCardRating: {
    fontSize: Typography.xs,
    color: Colors.textSecondary,
    fontWeight: Typography.medium,
  },
  vendorCardCategory: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
  },
  vendorCardPrice: {
    fontSize: Typography.sm,
    fontWeight: Typography.bold,
    color: Colors.primary,
  },
  inspirationGrid: {
    paddingHorizontal: Spacing.xl,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  inspirationItem: {
    borderRadius: Radius.lg,
    overflow: 'hidden',
    flex: 1,
    minHeight: 120,
    ...Shadow.sm,
  },
  inspirationLarge: {
    flex: 2,
    minHeight: 160,
  },
  inspirationImage: {
    width: '100%',
    height: '100%',
    minHeight: 120,
  },
  inspirationOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.35)',
    padding: Spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  inspirationTitle: {
    fontSize: Typography.xs,
    fontWeight: Typography.semibold,
    color: Colors.white,
    flex: 1,
  },
  inspirationStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  inspirationStatText: {
    fontSize: Typography.xs,
    color: Colors.white,
    fontWeight: Typography.medium,
  },
});

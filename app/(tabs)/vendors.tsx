import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  FlatList,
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

const CATEGORY_KEYS = ['all', 'venues', 'flowers', 'catering', 'photos', 'music', 'dress', 'cake'] as const;

export default function VendorsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { vendors, toggleSaveVendor } = useApp();
  const { t, isRTL } = useLanguage();
  const [selectedCategoryKey, setSelectedCategoryKey] = useState<typeof CATEGORY_KEYS[number]>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryName = t.vendors.categories[selectedCategoryKey];

  const filteredVendors = vendors.filter(v => {
    const matchesCategory = selectedCategoryKey === 'all' ||
      v.category.toLowerCase() === selectedCategoryKey.replace(/s$/, '') ||
      v.category === categoryName ||
      v.category.toLowerCase() === selectedCategoryKey.toLowerCase() ||
      v.category.toLowerCase().startsWith(selectedCategoryKey.toLowerCase().replace(/s$/, ''));
    const matchesSearch = v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={[styles.header, isRTL && styles.rowReverse]}>
        <Text style={[styles.headerTitle, isRTL && styles.rtlText]}>{t.vendors.title}</Text>
        <Pressable style={styles.filterBtn}>
          <MaterialIcons name="tune" size={20} color={Colors.textPrimary} />
        </Pressable>
      </View>

      {/* Search */}
      <View style={[styles.searchContainer, isRTL && styles.rowReverse]}>
        <MaterialIcons name="search" size={20} color={Colors.textMuted} />
        <TextInput
          style={[styles.searchInput, isRTL && styles.rtlText]}
          placeholder={t.vendors.searchPlaceholder}
          placeholderTextColor={Colors.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
          textAlign={isRTL ? 'right' : 'left'}
        />
        {searchQuery.length > 0 ? (
          <Pressable onPress={() => setSearchQuery('')}>
            <MaterialIcons name="close" size={18} color={Colors.textMuted} />
          </Pressable>
        ) : null}
      </View>

      {/* Categories */}
      <View style={styles.categoriesWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[styles.categoriesScroll, isRTL && styles.categoriesScrollRTL]}
        >
          {CATEGORY_KEYS.map((key) => (
            <Pressable
              key={key}
              style={[styles.categoryChip, selectedCategoryKey === key && styles.categoryChipActive]}
              onPress={() => setSelectedCategoryKey(key)}
            >
              <Text style={[styles.categoryText, selectedCategoryKey === key && styles.categoryTextActive]}>
                {t.vendors.categories[key]}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {/* Results count */}
      <Text style={[styles.resultsCount, isRTL && styles.rtlText]}>
        {filteredVendors.length} {t.vendors.vendorsFound}
      </Text>

      {/* Vendor List */}
      <FlatList
        data={filteredVendors}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [styles.vendorCard, pressed && { opacity: 0.92 }]}
            onPress={() => router.push(`/vendor/${item.id}` as any)}
          >
            <Image
              source={{ uri: item.image }}
              style={styles.vendorImage}
              contentFit="cover"
              transition={200}
            />
            <Pressable
              style={[styles.saveBtn, isRTL ? styles.saveBtnRTL : undefined]}
              onPress={() => toggleSaveVendor(item.id)}
            >
              <MaterialIcons
                name={item.saved ? 'bookmark' : 'bookmark-border'}
                size={20}
                color={item.saved ? Colors.primary : Colors.white}
              />
            </Pressable>
            <View style={[styles.categoryBadge, isRTL ? styles.categoryBadgeRTL : undefined]}>
              <Text style={styles.categoryBadgeText}>{item.category}</Text>
            </View>
            <View style={styles.vendorInfo}>
              <View style={styles.vendorInfoTop}>
                <View style={[styles.vendorNameRow, isRTL && styles.rowReverse]}>
                  <Text style={[styles.vendorName, isRTL && styles.rtlText]}>{item.name}</Text>
                  <View style={[styles.ratingBadge, isRTL && styles.rowReverse]}>
                    <MaterialIcons name="star" size={12} color={Colors.warning} />
                    <Text style={styles.ratingText}>{item.rating}</Text>
                  </View>
                </View>
                <View style={[styles.locationRow, isRTL && styles.rowReverse]}>
                  <MaterialIcons name="place" size={14} color={Colors.textMuted} />
                  <Text style={styles.locationText}>{item.location}</Text>
                </View>
              </View>
              <View style={[styles.vendorInfoBottom, isRTL && styles.rowReverse]}>
                <View style={[styles.tagsRow, isRTL && styles.rowReverse]}>
                  {item.tags.slice(0, 2).map((tag) => (
                    <View key={tag} style={styles.tag}>
                      <Text style={styles.tagText}>{tag}</Text>
                    </View>
                  ))}
                </View>
                <Text style={styles.priceText}>{t.vendors.startingFrom} {item.price}</Text>
              </View>
              <Text style={[styles.reviewsText, isRTL && styles.rtlText]}>
                {item.reviews} {t.common.reviews}
              </Text>
            </View>
          </Pressable>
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
  filterBtn: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.sm,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: Spacing.xl,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.sm + 2,
    gap: Spacing.sm,
    marginBottom: Spacing.base,
    ...Shadow.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: Typography.base,
    color: Colors.textPrimary,
    includeFontPadding: false,
  },
  categoriesWrapper: {
    height: 52,
    marginBottom: Spacing.sm,
  },
  categoriesScroll: {
    paddingHorizontal: Spacing.xl,
    alignItems: 'center',
    gap: Spacing.sm,
  },
  categoriesScrollRTL: {
    flexDirection: 'row-reverse',
  },
  categoryChip: {
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.xs + 2,
    borderRadius: Radius.full,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  categoryChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  categoryText: {
    fontSize: Typography.sm,
    color: Colors.textSecondary,
    fontWeight: Typography.medium,
  },
  categoryTextActive: {
    color: Colors.white,
  },
  resultsCount: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.sm,
    fontWeight: Typography.medium,
  },
  listContent: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.base,
    paddingBottom: 32,
  },
  vendorCard: {
    borderRadius: Radius.xl,
    backgroundColor: Colors.surface,
    overflow: 'hidden',
    ...Shadow.md,
  },
  vendorImage: {
    width: '100%',
    height: 180,
  },
  saveBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 36,
    height: 36,
    borderRadius: Radius.full,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnRTL: {
    right: undefined,
    left: 12,
  },
  categoryBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  categoryBadgeRTL: {
    left: undefined,
    right: 12,
  },
  categoryBadgeText: {
    fontSize: Typography.xs,
    color: Colors.primary,
    fontWeight: Typography.semibold,
  },
  vendorInfo: {
    padding: Spacing.base,
  },
  vendorInfoTop: {
    marginBottom: Spacing.sm,
  },
  vendorNameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  vendorName: {
    fontSize: Typography.md,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    flex: 1,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: Colors.surfaceAlt,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.full,
  },
  ratingText: {
    fontSize: Typography.xs,
    fontWeight: Typography.semibold,
    color: Colors.textPrimary,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  locationText: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  vendorInfoBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  tagsRow: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  tag: {
    backgroundColor: Colors.primaryLight + '40',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radius.full,
  },
  tagText: {
    fontSize: Typography.xs,
    color: Colors.primary,
    fontWeight: Typography.medium,
  },
  priceText: {
    fontSize: Typography.base,
    fontWeight: Typography.bold,
    color: Colors.primary,
  },
  reviewsText: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
  },
});

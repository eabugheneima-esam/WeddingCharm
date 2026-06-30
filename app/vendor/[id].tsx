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
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Colors, Typography, Spacing, Radius, Shadow } from '@/constants/theme';
import { useApp } from '@/hooks/useApp';
import { useAlert } from '@/template';
import { useLanguage } from '@/hooks/useLanguage';

const { width } = Dimensions.get('window');

export default function VendorDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { vendors, toggleSaveVendor } = useApp();
  const { showAlert } = useAlert();
  const { t, isRTL } = useLanguage();
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  const vendor = vendors.find(v => v.id === id);

  if (!vendor) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>{t.common.vendorNotFound}</Text>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backLink}>{t.common.goBack}</Text>
        </Pressable>
      </View>
    );
  }

  const handleContact = () => {
    showAlert(
      t.vendors.contactTitle + ' ' + vendor.name,
      t.common.contactMessage,
      [
        { text: t.common.cancel, style: 'cancel' },
        {
          text: t.common.sendInquiry,
          onPress: () => showAlert(t.common.inquirySent, t.common.inquiryMessage),
        },
      ]
    );
  };

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Gallery */}
        <View style={styles.gallery}>
          <Image
            source={{ uri: vendor.gallery[activeGalleryIndex] }}
            style={styles.heroImage}
            contentFit="cover"
            transition={300}
          />
          {/* Gallery thumbnails */}
          <View style={[styles.galleryThumbs, isRTL && styles.rowReverse]}>
            {vendor.gallery.map((img, idx) => (
              <Pressable key={idx} onPress={() => setActiveGalleryIndex(idx)}>
                <Image
                  source={{ uri: img }}
                  style={[
                    styles.thumb,
                    idx === activeGalleryIndex && styles.thumbActive,
                  ]}
                  contentFit="cover"
                  transition={100}
                />
              </Pressable>
            ))}
          </View>

          {/* Back button */}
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

          {/* Save button */}
          <Pressable
            style={[styles.heroSaveBtn, { top: insets.top + 12 }, isRTL ? styles.heroSaveBtnRTL : undefined]}
            onPress={() => toggleSaveVendor(vendor.id)}
          >
            <MaterialIcons
              name={vendor.saved ? 'bookmark' : 'bookmark-border'}
              size={22}
              color={vendor.saved ? Colors.primary : Colors.textPrimary}
            />
          </Pressable>
        </View>

        {/* Info */}
        <View style={styles.infoSection}>
          {/* Category badge */}
          <View style={[styles.catBadgeRow, isRTL && styles.catBadgeRowRTL]}>
            <View style={styles.catBadge}>
              <Text style={styles.catBadgeText}>{vendor.category}</Text>
            </View>
          </View>

          {/* Name & rating */}
          <Text style={[styles.vendorName, isRTL && styles.rtlText]}>{vendor.name}</Text>

          <View style={[styles.ratingRow, isRTL && styles.rowReverse]}>
            <MaterialIcons name="star" size={18} color={Colors.warning} />
            <Text style={styles.ratingScore}>{vendor.rating}</Text>
            <Text style={styles.ratingReviews}>({vendor.reviews} {t.common.reviews})</Text>
            <Text style={styles.priceRange}>{vendor.priceRange}</Text>
          </View>

          <View style={[styles.locationRow, isRTL && styles.rowReverse]}>
            <MaterialIcons name="place" size={16} color={Colors.textMuted} />
            <Text style={styles.locationText}>{vendor.location}</Text>
          </View>

          {/* Tags */}
          <View style={[styles.tagsRow, isRTL && styles.rowReverse]}>
            {vendor.tags.map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>

          {/* Description */}
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>{t.vendors.about}</Text>
          <Text style={[styles.description, isRTL && styles.rtlText]}>{vendor.description}</Text>

          {/* Pricing highlight */}
          <View style={[styles.pricingCard, isRTL && styles.rowReverse]}>
            <View>
              <Text style={[styles.pricingLabel, isRTL && styles.rtlText]}>{t.vendors.startingPrice}</Text>
              <Text style={[styles.pricingValue, isRTL && styles.rtlText]}>{vendor.price}</Text>
            </View>
            <MaterialIcons name="info-outline" size={20} color={Colors.textMuted} />
          </View>

          {/* Reviews section */}
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>{t.vendors.reviewsTitle}</Text>
          <View style={styles.reviewsOverview}>
            <View style={styles.reviewsScore}>
              <Text style={styles.bigScore}>{vendor.rating}</Text>
              <View style={[styles.starsRow, isRTL && styles.rowReverse]}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <MaterialIcons
                    key={s}
                    name="star"
                    size={16}
                    color={s <= Math.round(vendor.rating) ? Colors.warning : Colors.border}
                  />
                ))}
              </View>
              <Text style={styles.reviewsTotal}>{vendor.reviews} {t.common.reviews}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Contact CTA */}
      <View style={[styles.ctaBar, isRTL && styles.rowReverse]}>
        <View>
          <Text style={[styles.ctaPrice, isRTL && styles.rtlText]}>{vendor.price}</Text>
          <Text style={[styles.ctaPriceLabel, isRTL && styles.rtlText]}>{t.vendors.startingPrice}</Text>
        </View>
        <Pressable
          style={({ pressed }) => [styles.contactBtn, pressed && { opacity: 0.85 }]}
          onPress={handleContact}
        >
          <Text style={styles.contactBtnText}>{t.vendors.sendInquiry}</Text>
        </Pressable>
      </View>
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
    backgroundColor: Colors.background,
  },
  notFoundText: {
    fontSize: Typography.base,
    color: Colors.textSecondary,
    marginBottom: Spacing.base,
  },
  backLink: {
    color: Colors.primary,
    fontSize: Typography.base,
    fontWeight: Typography.medium,
  },
  gallery: {
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: 300,
  },
  galleryThumbs: {
    flexDirection: 'row',
    gap: Spacing.sm,
    padding: Spacing.base,
    backgroundColor: Colors.surface,
  },
  rowReverse: {
    flexDirection: 'row-reverse',
  },
  rtlText: {
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  thumb: {
    width: 56,
    height: 56,
    borderRadius: Radius.sm,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  thumbActive: {
    borderColor: Colors.primary,
  },
  backBtn: {
    position: 'absolute',
    left: 16,
    width: 40,
    height: 40,
    borderRadius: Radius.full,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.sm,
  },
  backBtnRTL: {
    left: undefined,
    right: 16,
  },
  heroSaveBtn: {
    position: 'absolute',
    right: 16,
    width: 40,
    height: 40,
    borderRadius: Radius.full,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.sm,
  },
  heroSaveBtnRTL: {
    right: undefined,
    left: 16,
  },
  infoSection: {
    padding: Spacing.xl,
  },
  catBadgeRow: {
    flexDirection: 'row',
    marginBottom: Spacing.sm,
  },
  catBadgeRowRTL: {
    flexDirection: 'row-reverse',
  },
  catBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.primaryLight + '50',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  catBadgeText: {
    fontSize: Typography.xs,
    color: Colors.primary,
    fontWeight: Typography.semibold,
  },
  vendorName: {
    fontSize: Typography.xxl,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  ratingScore: {
    fontSize: Typography.base,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
  },
  ratingReviews: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    flex: 1,
  },
  priceRange: {
    fontSize: Typography.sm,
    fontWeight: Typography.semibold,
    color: Colors.primary,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: Spacing.base,
  },
  locationText: {
    fontSize: Typography.sm,
    color: Colors.textSecondary,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  tag: {
    backgroundColor: Colors.surfaceAlt,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tagText: {
    fontSize: Typography.sm,
    color: Colors.textSecondary,
    fontWeight: Typography.medium,
  },
  sectionTitle: {
    fontSize: Typography.md,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  description: {
    fontSize: Typography.base,
    color: Colors.textSecondary,
    lineHeight: 24,
    marginBottom: Spacing.xl,
  },
  pricingCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight + '25',
    padding: Spacing.base,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.primaryLight,
    marginBottom: Spacing.xl,
  },
  pricingLabel: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    marginBottom: 4,
  },
  pricingValue: {
    fontSize: Typography.xl,
    fontWeight: Typography.bold,
    color: Colors.primary,
  },
  reviewsOverview: {
    alignItems: 'center',
    paddingVertical: Spacing.base,
  },
  reviewsScore: {
    alignItems: 'center',
    gap: 6,
  },
  bigScore: {
    fontSize: 48,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    lineHeight: 56,
  },
  starsRow: {
    flexDirection: 'row',
    gap: 2,
  },
  reviewsTotal: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  ctaBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.base,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
    ...Shadow.lg,
  },
  ctaPrice: {
    fontSize: Typography.xl,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
  },
  ctaPriceLabel: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
  },
  contactBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.xxl,
    paddingVertical: Spacing.base,
    borderRadius: Radius.full,
  },
  contactBtnText: {
    color: Colors.white,
    fontSize: Typography.base,
    fontWeight: Typography.semibold,
  },
});

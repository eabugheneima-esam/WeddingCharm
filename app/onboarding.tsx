import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ScrollView,
  Pressable,
} from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, Radius } from '@/constants/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { useLanguage } from '@/hooks/useLanguage';
import { MaterialIcons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

const ONBOARDING_IMAGES = [
  'https://images.unsplash.com/photo-1519741497674-611481863552?w=800',
  'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800',
  'https://images.unsplash.com/photo-1510076857177-7470076d4098?w=800',
];

export default function OnboardingScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { t, isRTL, language, toggleLanguage } = useLanguage();

  const SLIDES = [
    {
      id: 1,
      title: t.onboarding.slide1Title,
      subtitle: t.onboarding.slide1Subtitle,
      image: ONBOARDING_IMAGES[0],
    },
    {
      id: 2,
      title: t.onboarding.slide2Title,
      subtitle: t.onboarding.slide2Subtitle,
      image: ONBOARDING_IMAGES[1],
    },
    {
      id: 3,
      title: t.onboarding.slide3Title,
      subtitle: t.onboarding.slide3Subtitle,
      image: ONBOARDING_IMAGES[2],
    },
  ];

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      const nextIndex = currentIndex + 1;
      scrollRef.current?.scrollTo({ x: nextIndex * width, animated: true });
      setCurrentIndex(nextIndex);
    } else {
      router.replace('/(tabs)');
    }
  };

  const handleSkip = () => {
    router.replace('/(tabs)');
  };

  const handleScroll = (event: any) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentIndex(index);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
      >
        {SLIDES.map((slide) => (
          <View key={slide.id} style={styles.slide}>
            <Image source={{ uri: slide.image }} style={styles.slideImage} contentFit="cover" />
            <LinearGradient
              colors={['transparent', 'rgba(253,248,244,0.7)', Colors.background]}
              style={styles.gradient}
            />
          </View>
        ))}
      </ScrollView>

      {/* Content overlay */}
      <View style={[styles.content, { paddingBottom: insets.bottom + Spacing.xl }]}>
        {/* Dots */}
        <View style={styles.dots}>
          {SLIDES.map((_, i) => (
            <View key={i} style={[styles.dot, i === currentIndex && styles.dotActive]} />
          ))}
        </View>

        <Text style={[styles.title, isRTL && styles.rtlText]}>{SLIDES[currentIndex].title}</Text>
        <Text style={[styles.subtitle, isRTL && styles.rtlText]}>{SLIDES[currentIndex].subtitle}</Text>

        <Pressable
          style={({ pressed }) => [styles.primaryBtn, pressed && { opacity: 0.85 }]}
          onPress={handleNext}
        >
          <Text style={styles.primaryBtnText}>
            {currentIndex === SLIDES.length - 1 ? t.onboarding.getStarted : t.onboarding.continue}
          </Text>
        </Pressable>

        {currentIndex < SLIDES.length - 1 ? (
          <Pressable style={styles.skipBtn} onPress={handleSkip}>
            <Text style={styles.skipText}>{t.onboarding.skip}</Text>
          </Pressable>
        ) : null}
      </View>

      {/* Top bar: skip + language toggle */}
      <View style={[styles.topBar, { top: insets.top + Spacing.base }, isRTL && styles.rowReverse]}>
        {currentIndex < SLIDES.length - 1 ? (
          <Pressable style={styles.topSkip} onPress={handleSkip}>
            <Text style={styles.topSkipText}>{t.onboarding.skip}</Text>
          </Pressable>
        ) : <View />}
        <Pressable style={styles.langToggle} onPress={toggleLanguage}>
          <MaterialIcons name="language" size={14} color={Colors.textSecondary} />
          <Text style={styles.langToggleText}>{language === 'en' ? 'عربي' : 'EN'}</Text>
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
  slide: {
    width,
    height,
    position: 'relative',
  },
  slideImage: {
    width: '100%',
    height: '100%',
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.6,
  },
  content: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.xl,
    alignItems: 'center',
  },
  dots: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: Spacing.xl,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: Radius.full,
    backgroundColor: Colors.primaryLight,
  },
  dotActive: {
    width: 24,
    backgroundColor: Colors.primary,
  },
  title: {
    fontSize: Typography.xxxl,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    textAlign: 'center',
    lineHeight: 42,
    marginBottom: Spacing.base,
  },
  subtitle: {
    fontSize: Typography.base,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: Spacing.xxl,
    paddingHorizontal: Spacing.md,
  },
  rtlText: {
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  rowReverse: {
    flexDirection: 'row-reverse',
  },
  primaryBtn: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.base,
    paddingHorizontal: Spacing.xxl,
    borderRadius: Radius.full,
    width: '100%',
    alignItems: 'center',
    marginBottom: Spacing.base,
  },
  primaryBtnText: {
    color: Colors.white,
    fontSize: Typography.base,
    fontWeight: Typography.semibold,
    letterSpacing: 0.5,
  },
  skipBtn: {
    paddingVertical: Spacing.sm,
  },
  skipText: {
    color: Colors.textMuted,
    fontSize: Typography.base,
    fontWeight: Typography.medium,
  },
  topBar: {
    position: 'absolute',
    left: Spacing.xl,
    right: Spacing.xl,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  topSkip: {
    backgroundColor: 'rgba(255,255,255,0.7)',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
  },
  topSkipText: {
    color: Colors.textSecondary,
    fontSize: Typography.sm,
    fontWeight: Typography.medium,
  },
  langToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.85)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
  },
  langToggleText: {
    color: Colors.textSecondary,
    fontSize: Typography.sm,
    fontWeight: Typography.semibold,
  },
});

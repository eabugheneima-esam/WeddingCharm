// Wedding Community App Theme
export const Colors = {
  // Primary palette - warm cream & blush
  primary: '#C4866A',        // Dusty terracotta/rose
  primaryLight: '#E8C4B0',   // Light blush
  primaryDark: '#9A5E48',    // Deep rose

  // Secondary - sage green
  secondary: '#8A9E7B',
  secondaryLight: '#C5D4BC',

  // Surfaces
  background: '#FDF8F4',     // Warm cream
  surface: '#FFFFFF',
  surfaceAlt: '#FAF3EE',     // Soft peach-cream
  card: '#FFFFFF',

  // Text
  textPrimary: '#3D2B1F',    // Dark warm brown
  textSecondary: '#7A5C4F',  // Medium brown
  textMuted: '#B39080',      // Muted warm
  textLight: '#D4B8AA',

  // UI
  border: '#EFE0D6',
  divider: '#F2E8E2',
  shadow: 'rgba(61, 43, 31, 0.08)',

  // Status
  success: '#8A9E7B',
  error: '#C47A6A',
  warning: '#D4A853',

  // Tab bar
  tabActive: '#C4866A',
  tabInactive: '#B39080',
  tabBar: '#FFFFFF',
  tabBarBorder: '#EFE0D6',

  white: '#FFFFFF',
  black: '#3D2B1F',
};

export const Typography = {
  // Sizes
  xs: 11,
  sm: 13,
  base: 16,
  md: 18,
  lg: 20,
  xl: 22,
  xxl: 26,
  xxxl: 32,

  // Weights
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 48,
};

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  full: 9999,
};

export const Shadow = {
  sm: {
    shadowColor: '#3D2B1F',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#3D2B1F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  lg: {
    shadowColor: '#3D2B1F',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.10,
    shadowRadius: 20,
    elevation: 8,
  },
};

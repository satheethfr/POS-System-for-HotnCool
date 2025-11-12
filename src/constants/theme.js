// Professional Minimal Color Theme - Navy to Light Blue Palette
export const colors = {
  // Primary Colors - Navy to Light Blue
  primary: '#0078c1', // Medium Blue
  primaryLight: '#004887', // Deep Blue
  primaryDark: '#002d54', // Navy
  primaryGradient: ['#002d54', '#004887', '#0078c1'], // Navy to Blue gradient
  
  // Accent Colors - Light Blue variations
  accent: '#a8daf9', // Light Blue
  accentLight: '#cde2ee', // Very Light Blue
  accentDark: '#0078c1', // Medium Blue
  
  // Background Colors - Clean whites and light blues
  bgPrimary: '#FFFFFF', // Pure white
  bgSecondary: '#cde2ee', // Very Light Blue
  bgTertiary: '#F8F9FA', // Off-white gray
  bgGradient: ['#FFFFFF', '#cde2ee'], // White to light blue
  
  // Text Colors - Professional grays
  textPrimary: '#002d54', // Navy (dark text)
  textSecondary: '#475569', // Medium gray
  textTertiary: '#94a3b8', // Light gray
  textLight: '#FFFFFF', // White
  
  // Status Colors - Subtle professional colors
  success: '#10B981', // Emerald (kept for consistency)
  successLight: '#34D399',
  warning: '#F59E0B', // Amber (kept for consistency)
  error: '#EF4444', // Red (kept for consistency)
  info: '#0078c1', // Medium Blue
  
  // Border Colors
  border: '#E2E8F0', // Light gray
  borderLight: '#F1F5F9', // Very light gray
  
  // Category Colors - Subtle variations of the palette
  hotBg: '#cde2ee', // Very Light Blue
  hotAccent: '#004887', // Deep Blue
  coolBg: '#cde2ee', // Very Light Blue
  coolAccent: '#0078c1', // Medium Blue
  iceBg: '#cde2ee', // Very Light Blue
  iceAccent: '#0078c1', // Medium Blue
  othersBg: '#cde2ee', // Very Light Blue
  othersAccent: '#004887', // Deep Blue
  
  // Best Selling Badge - Subtle accent
  bestSelling: '#a8daf9', // Light Blue
  bestSellingLight: '#cde2ee', // Very Light Blue
  bestSellingText: '#002d54', // Navy
  
  // Header - Solid Navy
  header: '#002d54', // Navy
  headerLight: '#004887', // Deep Blue
  
  // Filter Selection - Subtle Navy
  filterActive: '#0078c1', // Medium Blue
  filterInactive: '#E2E8F0', // Light gray
};

// Typography - Clean and Professional
export const typography = {
  // Font Sizes
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 28,
  '4xl': 32,
  
  // Font Weights - Simplified
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  
  // Line Heights - Improved readability
  lineHeight: {
    tight: 1.3,
    normal: 1.5,
    relaxed: 1.7,
  },
  
  // Letter Spacing - Subtle
  letterSpacing: {
    tight: -0.3,
    normal: 0,
    wide: 0.5,
  },
};

// Spacing - Generous for breathing room
export const spacing = {
  xs: 6,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 40,
  '3xl': 48,
  '4xl': 56,
  '5xl': 64,
  '6xl': 72,
  '7xl': 80,
  '8xl': 88,
};

// Border Radius - Clean and modern
export const borderRadius = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

// Shadows - Subtle and professional
export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
};

// Icon Names for react-native-vector-icons (Feather icons)
export const icons = {
  pos: 'shopping-cart',
  history: 'bar-chart-2',
  manage: 'settings',
  hot: 'flame',
  cool: 'droplet',
  ice: 'cloud',
  others: 'package',
  best: 'star',
  add: 'plus',
  edit: 'edit-2',
  delete: 'trash-2',
  cancel: 'x',
  save: 'save',
  export: 'upload',
  import: 'download',
  check: 'check',
  close: 'x',
  back: 'chevron-left',
  forward: 'chevron-right',
  up: 'chevron-up',
  down: 'chevron-down',
  search: 'search',
  filter: 'filter',
};

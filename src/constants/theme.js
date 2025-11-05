// Vibrant Modern Color Theme with Gradients
export const colors = {
  // Primary Colors - Vibrant Blue-Purple Gradient
  primary: '#6366F1', // Vibrant Indigo
  primaryLight: '#8B5CF6', // Bright Purple
  primaryDark: '#4F46E5', // Deep Indigo
  primaryGradient: ['#6366F1', '#8B5CF6', '#A855F7'], // Indigo to Purple gradient
  
  // Secondary Colors - Vibrant Red-Pink Gradient
  secondary: '#EC4899', // Vibrant Pink
  secondaryLight: '#F472B6', // Bright Pink
  secondaryDark: '#DB2777', // Deep Pink
  secondaryGradient: ['#EC4899', '#F472B6', '#FB7185'], // Pink gradient
  
  // Accent Colors - Vibrant Orange-Yellow
  accent: '#F59E0B', // Amber
  accentLight: '#FBBF24', // Bright Amber
  accentGradient: ['#F59E0B', '#FBBF24', '#FCD34D'], // Amber gradient
  
  // Background Colors - Soft Gradient Backgrounds
  bgPrimary: '#FAFAFA', // Off-white
  bgSecondary: '#FFFFFF', // Pure white
  bgTertiary: '#F8F9FA', // Light gray
  bgGradient: ['#F8F9FA', '#FFFFFF', '#FAFAFA'], // Subtle gradient
  
  // Text Colors
  textPrimary: '#0F172A', // Deep slate
  textSecondary: '#475569', // Medium slate
  textTertiary: '#64748B', // Light slate
  textLight: '#FFFFFF', // White
  
  // Status Colors - Vibrant
  success: '#10B981', // Emerald
  successLight: '#34D399',
  successGradient: ['#10B981', '#34D399'],
  warning: '#F59E0B', // Amber
  warningGradient: ['#F59E0B', '#FBBF24'],
  error: '#EF4444', // Red
  errorGradient: ['#EF4444', '#F87171'],
  info: '#3B82F6', // Blue
  infoGradient: ['#3B82F6', '#60A5FA'],
  
  // Border Colors
  border: '#E2E8F0', // Light slate
  borderLight: '#F1F5F9', // Very light slate
  
  // Category Colors - Vibrant
  hotBg: '#FEE2E2', // Light red
  hotAccent: '#EF4444', // Bright red
  hotGradient: ['#FEE2E2', '#FECACA', '#FCA5A5'], // Red gradient
  coolBg: '#DBEAFE', // Light blue
  coolAccent: '#3B82F6', // Bright blue
  coolGradient: ['#DBEAFE', '#BFDBFE', '#93C5FD'], // Blue gradient
  iceBg: '#E0F2FE', // Light cyan
  iceAccent: '#06B6D4', // Bright cyan
  iceGradient: ['#E0F2FE', '#BAE6FD', '#7DD3FC'], // Cyan gradient
  othersBg: '#F3E8FF', // Light purple
  othersAccent: '#A855F7', // Bright purple
  othersGradient: ['#F3E8FF', '#E9D5FF', '#D8B4FE'], // Purple gradient
  
  // Best Selling Badge - Vibrant Gold
  bestSelling: '#FCD34D', // Bright yellow
  bestSellingLight: '#FDE047',
  bestSellingText: '#78350F', // Dark brown
  bestSellingGradient: ['#FCD34D', '#FDE047', '#FEF08A'], // Gold gradient
  
  // Header - Red to Blue Gradient
  headerRed: '#EF4444', // Vibrant Red (left side)
  headerRedLight: '#F87171', // Lighter Red
  headerBlue: '#3B82F6', // Bright Sky Blue (right side)
  headerBlueLight: '#60A5FA', // Lighter Blue
  headerGradient: ['#EF4444', '#F87171', '#60A5FA', '#3B82F6'], // Red to Blue gradient
  
  // Filter Selection - 50/50 Red-Blue Mix
  filterRed: '#7F1514', // Deep Red
  filterBlue: '#001D4A', // Deep Blue
  filterMixed: '#40192F', // 50/50 mix of red and blue (RGB average)
};

// Typography - Bold and Modern
export const typography = {
  // Font Sizes - Enhanced for better hierarchy
  xs: 11,
  sm: 13,
  base: 16,
  lg: 18,
  xl: 22,
  '2xl': 26,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
  
  // Font Weights - Bold emphasis
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
  black: '900',
  
  // Line Heights
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
  
  // Letter Spacing for modern look
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
  },
};

// Spacing
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
};

// Border Radius
export const borderRadius = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

// Shadows - Enhanced with color and depth
export const shadows = {
  sm: {
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  lg: {
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  xl: {
    shadowColor: '#A855F7',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  // Colored shadows for different elements
  primary: {
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  secondary: {
    shadowColor: '#EC4899',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  accent: {
    shadowColor: '#F59E0B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
};

// Icons (Unicode Symbols)
export const icons = {
  pos: '💳',
  history: '📊',
  manage: '⚙️',
  hot: '🔥',
  cool: '🧊',
  ice: '❄️',
  others: '📦',
  best: '⭐',
  add: '➕',
  edit: '✏️',
  delete: '🗑️',
  cancel: '✕',
  save: '💾',
  export: '📤',
  import: '📥',
  check: '✓',
  close: '✕',
  back: '←',
  forward: '→',
  up: '↑',
  down: '↓',
};


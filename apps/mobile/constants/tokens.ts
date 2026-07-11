export const Colors = {
  primary: '#16A34A',
  primaryDark: '#166534',
  primaryLight: '#22C55E',
  primarySubtle: '#F0FDF4',

  background: '#F8FAFC',
  surface: '#FFFFFF',

  textPrimary: '#111827',
  textSecondary: '#6B7280',
  textDisabled: '#D1D5DB',

  border: '#E5E7EB',
  borderLight: '#F3F4F6',

  error: '#DC2626',
  errorSubtle: '#FEF2F2',

  success: '#16A34A',
  successSubtle: '#F0FDF4',

  processing: '#F97316',
  processingSubtle: '#FFF7ED',
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 999,
} as const;

export const FontSize = {
  xs: 11,
  sm: 13,
  base: 15,
  md: 17,
  lg: 20,
  xl: 24,
  xxl: 30,
} as const;

export const FontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

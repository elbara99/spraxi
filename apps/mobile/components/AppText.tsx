import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { Colors, FontSize, FontWeight } from '@/constants/tokens';

type Variant =
  | 'display'
  | 'heading'
  | 'subheading'
  | 'body'
  | 'bodySmall'
  | 'caption'
  | 'label';

interface AppTextProps extends TextProps {
  variant?: Variant;
  color?: string;
  weight?: keyof typeof FontWeight;
}

export function AppText({
  variant = 'body',
  color,
  weight,
  style,
  ...props
}: AppTextProps) {
  return (
    <Text
      style={[
        styles.base,
        styles[variant],
        color ? { color } : undefined,
        weight ? { fontWeight: FontWeight[weight] } : undefined,
        style,
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    color: Colors.textPrimary,
    fontWeight: FontWeight.regular,
  },
  display: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
    letterSpacing: -0.5,
    lineHeight: 36,
  },
  heading: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    lineHeight: 30,
    letterSpacing: -0.3,
  },
  subheading: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.semibold,
    lineHeight: 26,
  },
  body: {
    fontSize: FontSize.base,
    lineHeight: 22,
  },
  bodySmall: {
    fontSize: FontSize.sm,
    lineHeight: 20,
  },
  caption: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
  label: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    letterSpacing: 0.2,
  },
});

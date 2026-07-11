import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing } from '@/constants/tokens';

interface ScreenProps extends ViewProps {
  children: React.ReactNode;
  padded?: boolean;
  safe?: boolean;
}

export function Screen({ children, padded = true, safe = true, style, ...props }: ScreenProps) {
  const content = (
    <View style={[styles.inner, padded && styles.padded, style]} {...props}>
      {children}
    </View>
  );

  if (safe) {
    return <SafeAreaView style={styles.container}>{content}</SafeAreaView>;
  }
  return <View style={styles.container}>{content}</View>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  inner: {
    flex: 1,
  },
  padded: {
    paddingHorizontal: Spacing.base,
  },
});

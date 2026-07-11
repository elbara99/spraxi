import React from 'react';
import { View, StyleSheet } from 'react-native';
import { AppText } from './AppText';
import { Colors, Spacing, Radius, FontSize, FontWeight } from '@/constants/tokens';
import type { GrammarRule } from '@/types/lesson';

interface GrammarCardProps {
  rule: GrammarRule;
}

export function GrammarCard({ rule }: GrammarCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.dot} />
        <AppText style={styles.title}>{rule.title}</AppText>
      </View>
      <AppText variant="body" color={Colors.textSecondary} style={styles.explanation}>
        {rule.explanation}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    padding: Spacing.base,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: Radius.full,
    backgroundColor: Colors.primary,
    marginRight: Spacing.sm,
  },
  title: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
    flex: 1,
  },
  explanation: {
    lineHeight: 22,
  },
});

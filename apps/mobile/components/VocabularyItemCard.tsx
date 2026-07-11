import React from 'react';
import { View, StyleSheet } from 'react-native';
import { AppText } from './AppText';
import { Colors, Spacing, Radius, FontSize, FontWeight } from '@/constants/tokens';
import type { VocabularyItem as TVocabItem } from '@/types/lesson';

interface VocabularyItemProps {
  item: TVocabItem;
}

export function VocabularyItemCard({ item }: VocabularyItemProps) {
  return (
    <View style={styles.card}>
      <AppText style={styles.german}>{item.german}</AppText>
      <AppText style={styles.arabic}>{item.arabic}</AppText>
      <AppText variant="bodySmall" color={Colors.textSecondary} style={styles.english}>
        {item.english}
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
    borderLeftWidth: 3,
    borderLeftColor: Colors.primaryLight,
  },
  german: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  arabic: {
    fontSize: FontSize.md,
    color: Colors.primary,
    textAlign: 'right',
    marginBottom: 2,
    writingDirection: 'rtl',
  },
  english: {
    marginTop: 2,
  },
});

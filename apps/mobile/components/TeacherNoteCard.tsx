import React from 'react';
import { View, StyleSheet } from 'react-native';
import { AppText } from './AppText';
import { Colors, Spacing, Radius, FontSize } from '@/constants/tokens';
import type { TeacherNote } from '@/types/lesson';

interface TeacherNoteCardProps {
  note: TeacherNote;
}

export function TeacherNoteCard({ note }: TeacherNoteCardProps) {
  return (
    <View style={styles.card}>
      <AppText style={styles.icon}>💡</AppText>
      <AppText variant="body" color={Colors.textPrimary} style={styles.content}>
        {note.content}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFBEB',
    borderRadius: Radius.md,
    padding: Spacing.base,
    marginBottom: Spacing.sm,
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  icon: {
    fontSize: FontSize.md,
    marginRight: Spacing.sm,
    marginTop: 1,
  },
  content: {
    flex: 1,
    lineHeight: 22,
  },
});

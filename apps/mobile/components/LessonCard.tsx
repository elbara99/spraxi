import React from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import { AppText } from './AppText';
import { Colors, Spacing, Radius, FontSize, FontWeight } from '@/constants/tokens';
import type { Lesson } from '@/types/lesson';

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('de-DE', { day: '2-digit', month: 'short', year: 'numeric' });
}

function formatDuration(seconds: number | null): string {
  if (!seconds) return '';
  const m = Math.round(seconds / 60);
  return `${m} min`;
}

interface LessonCardProps {
  lesson: Lesson;
  onPress?: () => void;
}

export function LessonCard({ lesson, onPress }: LessonCardProps) {
  const title = lesson.result?.title ?? lesson.originalFilename;
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.75}
      accessibilityRole="button"
      accessibilityLabel={`Open lesson: ${title}`}
    >
      <View style={styles.top}>
        <AppText variant="label" style={styles.title} numberOfLines={1}>
          {title}
        </AppText>
        {lesson.status === 'completed' && (
          <View style={styles.badge}>
            <AppText style={styles.badgeText}>✓</AppText>
          </View>
        )}
      </View>
      <View style={styles.meta}>
        <AppText variant="caption">{formatDate(lesson.createdAt)}</AppText>
        {lesson.audioDurationSeconds != null && (
          <AppText variant="caption" style={styles.dot}>
            · {formatDuration(lesson.audioDurationSeconds)}
          </AppText>
        )}
      </View>
    </TouchableOpacity>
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
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.xs,
  },
  title: {
    flex: 1,
    fontSize: FontSize.base,
    fontWeight: FontWeight.medium,
    color: Colors.textPrimary,
    marginRight: Spacing.sm,
  },
  badge: {
    backgroundColor: Colors.primarySubtle,
    borderRadius: Radius.full,
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 11,
    color: Colors.primary,
    fontWeight: FontWeight.bold,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    marginLeft: Spacing.xs,
  },
});

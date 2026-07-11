import React from 'react';
import { ScrollView, View, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { AppText } from '@/components/AppText';
import { LessonCard } from '@/components/LessonCard';
import { Colors, Spacing, Radius, FontSize, FontWeight } from '@/constants/tokens';
import { mockLessons } from '@/data/mockLessons';

export default function HomeScreen() {
  return (
    <Screen padded={false} safe>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <AppText variant="display">Spraxi</AppText>
          <AppText variant="body" color={Colors.textSecondary} style={styles.tagline}>
            Aus Audio werden Notizen.
          </AppText>
        </View>

        {/* Upload CTA */}
        <TouchableOpacity
          style={styles.uploadCard}
          onPress={() => router.push('/upload')}
          activeOpacity={0.85}
          accessibilityRole="button"
          accessibilityLabel="Upload audio recording"
        >
          <AppText style={styles.uploadIcon}>🎙️</AppText>
          <View style={styles.uploadText}>
            <AppText style={styles.uploadTitle}>Upload Audio</AppText>
            <AppText variant="bodySmall" color={Colors.primaryDark}>
              Turn your classroom recording into study notes
            </AppText>
          </View>
          <AppText style={styles.arrow}>→</AppText>
        </TouchableOpacity>

        {/* Recent Lessons */}
        <View style={styles.section}>
          <AppText variant="subheading" style={styles.sectionTitle}>
            Recent Lessons
          </AppText>
          {mockLessons.map((lesson) => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              onPress={() => router.push(`/lesson/${lesson.id}`)}
            />
          ))}
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: Spacing.base,
    paddingBottom: Spacing.xl,
  },
  header: {
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  tagline: {
    marginTop: Spacing.xs,
  },
  uploadCard: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.lg,
    padding: Spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  uploadIcon: {
    fontSize: 28,
    marginRight: Spacing.md,
  },
  uploadText: {
    flex: 1,
  },
  uploadTitle: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.surface,
    marginBottom: 2,
  },
  arrow: {
    fontSize: FontSize.lg,
    color: Colors.surface,
    opacity: 0.8,
  },
  section: {
    marginTop: Spacing.sm,
  },
  sectionTitle: {
    marginBottom: Spacing.sm,
  },
});

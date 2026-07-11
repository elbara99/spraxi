import React from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { AppText } from '@/components/AppText';
import { LessonCard } from '@/components/LessonCard';
import { EmptyState } from '@/components/EmptyState';
import { Colors, Spacing } from '@/constants/tokens';
import { mockLessons } from '@/data/mockLessons';

export default function HistoryScreen() {
  return (
    <Screen padded={false} safe>
      <View style={styles.topBar}>
        <AppText variant="heading">History</AppText>
      </View>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {mockLessons.length === 0 ? (
          <EmptyState
            emoji="📂"
            title="No lessons yet"
            subtitle="Upload your first audio recording to get started."
          />
        ) : (
          mockLessons.map((lesson) => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              onPress={() => router.push(`/lesson/${lesson.id}`)}
            />
          ))
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topBar: {
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.base,
    paddingBottom: Spacing.sm,
    backgroundColor: Colors.background,
  },
  scroll: {
    paddingHorizontal: Spacing.base,
    paddingBottom: Spacing.xl,
    paddingTop: Spacing.sm,
  },
});

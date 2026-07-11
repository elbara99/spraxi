import React, { useState } from 'react';
import { ScrollView, View, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { AppText } from '@/components/AppText';
import { GrammarCard } from '@/components/GrammarCard';
import { VocabularyItemCard } from '@/components/VocabularyItemCard';
import { TeacherNoteCard } from '@/components/TeacherNoteCard';
import { EmptyState } from '@/components/EmptyState';
import { Colors, Spacing, FontSize, FontWeight } from '@/constants/tokens';
import { mockLessons } from '@/data/mockLessons';

type Tab = 'summary' | 'grammar' | 'vocabulary' | 'notes';

const TABS: { id: Tab; label: string }[] = [
  { id: 'summary', label: 'Summary' },
  { id: 'grammar', label: 'Grammar' },
  { id: 'vocabulary', label: 'Vocab' },
  { id: 'notes', label: 'Notes' },
];

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<Tab>('summary');

  const lesson = mockLessons.find((l) => l.id === id);
  const result = lesson?.result;

  if (!lesson || !result) {
    return (
      <Screen safe>
        <EmptyState emoji="🔍" title="Lesson not found" />
      </Screen>
    );
  }

  return (
    <Screen padded={false} safe>
      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Go back"
          style={styles.back}
        >
          <AppText style={styles.backText}>←</AppText>
        </TouchableOpacity>
        <AppText variant="label" numberOfLines={1} style={styles.topTitle}>
          {result.title}
        </AppText>
      </View>

      {/* Tab bar */}
      <View style={styles.tabBar}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            style={[styles.tab, activeTab === tab.id && styles.tabActive]}
            onPress={() => setActiveTab(tab.id)}
            accessibilityRole="tab"
            accessibilityState={{ selected: activeTab === tab.id }}
          >
            <AppText
              style={[
                styles.tabLabel,
                activeTab === tab.id && styles.tabLabelActive,
              ]}
            >
              {tab.label}
            </AppText>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === 'summary' && (
          <View>
            <AppText variant="subheading" style={styles.sectionHeading}>
              {result.title}
            </AppText>
            <AppText variant="body" color={Colors.textSecondary} style={styles.meta}>
              {new Date(result.createdAt).toLocaleDateString('de-DE', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </AppText>
            <AppText variant="body" style={styles.summaryText}>
              {result.summary}
            </AppText>
          </View>
        )}

        {activeTab === 'grammar' && (
          <View>
            {result.grammar.length === 0 ? (
              <EmptyState emoji="📖" title="No grammar rules" />
            ) : (
              result.grammar.map((rule) => <GrammarCard key={rule.id} rule={rule} />)
            )}
          </View>
        )}

        {activeTab === 'vocabulary' && (
          <View>
            {result.vocabulary.length === 0 ? (
              <EmptyState emoji="🔤" title="No vocabulary" />
            ) : (
              result.vocabulary.map((item) => (
                <VocabularyItemCard key={item.id} item={item} />
              ))
            )}
          </View>
        )}

        {activeTab === 'notes' && (
          <View>
            {result.teacherNotes.length === 0 ? (
              <EmptyState emoji="📝" title="No teacher notes" />
            ) : (
              result.teacherNotes.map((note) => (
                <TeacherNoteCard key={note.id} note={note} />
              ))
            )}
          </View>
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  back: {
    marginRight: Spacing.sm,
    padding: Spacing.xs,
  },
  backText: {
    fontSize: FontSize.lg,
    color: Colors.primary,
  },
  topTitle: {
    flex: 1,
    fontSize: FontSize.base,
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    paddingHorizontal: Spacing.xs,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: Colors.primary,
  },
  tabLabel: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    color: Colors.textSecondary,
  },
  tabLabelActive: {
    color: Colors.primary,
    fontWeight: FontWeight.semibold,
  },
  scroll: {
    padding: Spacing.base,
    paddingBottom: Spacing.xl,
  },
  sectionHeading: {
    marginBottom: Spacing.xs,
  },
  meta: {
    marginBottom: Spacing.base,
  },
  summaryText: {
    lineHeight: 24,
    color: Colors.textPrimary,
  },
});

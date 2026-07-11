import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { AppText } from '@/components/AppText';
import { AppButton } from '@/components/AppButton';
import { ProcessingStep } from '@/components/ProcessingStep';
import { Colors, Spacing } from '@/constants/tokens';

const STEPS = [
  'Uploading audio',
  'Transcribing lesson',
  'Organising content',
  'Creating study notes',
];

const STEP_DURATION_MS = 1800;

export default function ProcessingScreen() {
  const [currentStep, setCurrentStep] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (currentStep < STEPS.length && !done) {
      const timer = setTimeout(() => {
        if (currentStep === STEPS.length - 1) {
          setDone(true);
        } else {
          setCurrentStep((s) => s + 1);
        }
      }, STEP_DURATION_MS);
      return () => clearTimeout(timer);
    }
  }, [currentStep, done]);

  function getStatus(index: number) {
    if (index < currentStep || done) return 'completed' as const;
    if (index === currentStep && !done) return 'active' as const;
    return 'pending' as const;
  }

  return (
    <Screen safe>
      <View style={styles.content}>
        <AppText style={styles.emoji}>{done ? '✅' : '⏳'}</AppText>
        <AppText variant="heading" style={styles.title}>
          {done ? 'Your lesson is ready.' : 'Preparing your lesson…'}
        </AppText>
        {!done && (
          <AppText variant="body" color={Colors.textSecondary} style={styles.subtitle}>
            This usually takes a few minutes.
          </AppText>
        )}

        <View style={styles.steps}>
          {STEPS.map((step, index) => (
            <ProcessingStep key={step} label={step} status={getStatus(index)} />
          ))}
        </View>

        {done && (
          <AppButton
            label="Open Lesson"
            fullWidth
            onPress={() => router.replace('/lesson/lesson-001')}
            style={styles.openBtn}
          />
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingBottom: Spacing.xxl,
  },
  emoji: {
    fontSize: 48,
    marginBottom: Spacing.base,
    textAlign: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  steps: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  openBtn: {
    marginTop: Spacing.base,
  },
});

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { AppText } from './AppText';
import { Colors, Spacing, Radius, FontSize, FontWeight } from '@/constants/tokens';

type StepStatus = 'completed' | 'active' | 'pending';

interface ProcessingStepProps {
  label: string;
  status: StepStatus;
}

export function ProcessingStep({ label, status }: ProcessingStepProps) {
  return (
    <View style={styles.row}>
      <View style={[styles.indicator, styles[status]]}>
        {status === 'completed' && <AppText style={styles.check}>✓</AppText>}
        {status === 'active' && <View style={styles.pulse} />}
        {status === 'pending' && <View style={styles.pendingDot} />}
      </View>
      <AppText
        style={[
          styles.label,
          status === 'completed' && styles.labelCompleted,
          status === 'active' && styles.labelActive,
          status === 'pending' && styles.labelPending,
        ]}
      >
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.base,
  },
  indicator: {
    width: 32,
    height: 32,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  completed: {
    backgroundColor: Colors.primary,
  },
  active: {
    backgroundColor: Colors.primarySubtle,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  pending: {
    backgroundColor: Colors.borderLight,
  },
  check: {
    color: Colors.surface,
    fontSize: 14,
    fontWeight: FontWeight.bold,
  },
  pulse: {
    width: 10,
    height: 10,
    borderRadius: Radius.full,
    backgroundColor: Colors.primary,
  },
  pendingDot: {
    width: 10,
    height: 10,
    borderRadius: Radius.full,
    backgroundColor: Colors.textDisabled,
  },
  label: {
    fontSize: FontSize.base,
  },
  labelCompleted: {
    color: Colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  labelActive: {
    color: Colors.textPrimary,
    fontWeight: FontWeight.semibold,
  },
  labelPending: {
    color: Colors.textDisabled,
  },
});

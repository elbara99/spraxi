import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { AppText } from '@/components/AppText';
import { AppButton } from '@/components/AppButton';
import { Colors, Spacing, Radius, FontSize, FontWeight } from '@/constants/tokens';
import { mockUploadFile } from '@/data/mockLessons';

const SUPPORTED_FORMATS = ['MP3', 'M4A', 'WAV'];

export default function UploadScreen() {
  const [fileSelected, setFileSelected] = useState(false);

  return (
    <Screen safe>
      {/* Back */}
      <TouchableOpacity
        onPress={() => router.back()}
        style={styles.back}
        accessibilityRole="button"
        accessibilityLabel="Go back"
      >
        <AppText style={styles.backText}>← Back</AppText>
      </TouchableOpacity>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <AppText variant="heading" style={styles.title}>
          Upload Recording
        </AppText>
        <AppText variant="body" color={Colors.textSecondary} style={styles.subtitle}>
          Select your German classroom audio recording. Spraxi will turn it into study notes.
        </AppText>

        {/* Drop zone */}
        <TouchableOpacity
          style={[styles.dropzone, fileSelected && styles.dropzoneSelected]}
          onPress={() => setFileSelected(true)}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="Select audio file"
        >
          {!fileSelected ? (
            <>
              <AppText style={styles.dropIcon}>🎵</AppText>
              <AppText style={styles.dropTitle}>Tap to select audio</AppText>
              <AppText variant="bodySmall" color={Colors.textSecondary} style={styles.dropSub}>
                Supported: {SUPPORTED_FORMATS.join(', ')}
              </AppText>
            </>
          ) : (
            <>
              <View style={styles.fileRow}>
                <AppText style={styles.fileIcon}>🎙️</AppText>
                <View>
                  <AppText style={styles.fileName}>{mockUploadFile.name}</AppText>
                  <AppText variant="bodySmall" color={Colors.textSecondary}>
                    {mockUploadFile.durationMinutes} min · {mockUploadFile.sizeLabel}
                  </AppText>
                </View>
              </View>
              <TouchableOpacity
                onPress={() => setFileSelected(false)}
                style={styles.removeBtn}
                accessibilityRole="button"
              >
                <AppText style={styles.removeText}>Remove</AppText>
              </TouchableOpacity>
            </>
          )}
        </TouchableOpacity>

        {/* Format hints */}
        <View style={styles.formatRow}>
          {SUPPORTED_FORMATS.map((fmt) => (
            <View key={fmt} style={styles.formatBadge}>
              <AppText style={styles.formatText}>{fmt}</AppText>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Continue */}
      <View style={styles.footer}>
        <AppButton
          label="Continue"
          fullWidth
          disabled={!fileSelected}
          onPress={() => router.replace('/processing')}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingBottom: Spacing.xl,
  },
  back: {
    paddingVertical: Spacing.sm,
  },
  backText: {
    fontSize: FontSize.base,
    color: Colors.primary,
    fontWeight: FontWeight.medium,
  },
  title: {
    marginBottom: Spacing.sm,
  },
  subtitle: {
    marginBottom: Spacing.lg,
    lineHeight: 22,
  },
  dropzone: {
    borderWidth: 2,
    borderColor: Colors.border,
    borderStyle: 'dashed',
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surface,
    minHeight: 160,
    marginBottom: Spacing.base,
  },
  dropzoneSelected: {
    borderColor: Colors.primary,
    borderStyle: 'solid',
    backgroundColor: Colors.primarySubtle,
  },
  dropIcon: {
    fontSize: 40,
    marginBottom: Spacing.sm,
  },
  dropTitle: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  dropSub: {
    textAlign: 'center',
  },
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  fileIcon: {
    fontSize: 32,
    marginRight: Spacing.md,
  },
  fileName: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  removeBtn: {
    marginTop: Spacing.sm,
  },
  removeText: {
    fontSize: FontSize.sm,
    color: Colors.error,
    fontWeight: FontWeight.medium,
  },
  formatRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  formatBadge: {
    backgroundColor: Colors.borderLight,
    borderRadius: Radius.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  formatText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.medium,
    color: Colors.textSecondary,
  },
  footer: {
    paddingTop: Spacing.base,
    paddingBottom: Spacing.sm,
  },
});

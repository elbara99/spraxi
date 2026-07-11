import React from 'react';
import { ScrollView, View, StyleSheet, TouchableOpacity } from 'react-native';
import { Screen } from '@/components/Screen';
import { AppText } from '@/components/AppText';
import { Colors, Spacing, Radius, FontSize, FontWeight } from '@/constants/tokens';

function SettingRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <AppText variant="body" color={Colors.textPrimary}>
        {label}
      </AppText>
      <AppText variant="body" color={Colors.textSecondary}>
        {value}
      </AppText>
    </View>
  );
}

export default function ProfileScreen() {
  return (
    <Screen padded={false} safe>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Avatar */}
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <AppText style={styles.avatarText}>👤</AppText>
          </View>
          <AppText variant="subheading">Your Profile</AppText>
          <AppText variant="bodySmall" color={Colors.textSecondary}>
            German Learner
          </AppText>
        </View>

        {/* Settings Section */}
        <View style={styles.section}>
          <AppText variant="label" color={Colors.textSecondary} style={styles.sectionLabel}>
            PREFERENCES
          </AppText>
          <View style={styles.card}>
            <SettingRow label="Language" value="English" />
            <View style={styles.divider} />
            <SettingRow label="Theme" value="Light" />
          </View>
        </View>

        <View style={styles.section}>
          <AppText variant="label" color={Colors.textSecondary} style={styles.sectionLabel}>
            ABOUT
          </AppText>
          <View style={styles.card}>
            <SettingRow label="Version" value="1.0.0" />
            <View style={styles.divider} />
            <SettingRow label="App" value="Spraxi" />
          </View>
        </View>

        <View style={styles.section}>
          <TouchableOpacity style={styles.logoutButton} activeOpacity={0.75} accessibilityRole="button">
            <AppText style={styles.logoutText}>Log Out</AppText>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  avatarSection: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    paddingTop: Spacing.lg,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: Radius.full,
    backgroundColor: Colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  avatarText: {
    fontSize: 32,
  },
  section: {
    paddingHorizontal: Spacing.base,
    marginBottom: Spacing.lg,
  },
  sectionLabel: {
    marginBottom: Spacing.sm,
    letterSpacing: 0.8,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.base,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginHorizontal: Spacing.base,
  },
  logoutButton: {
    alignItems: 'center',
    paddingVertical: Spacing.base,
    backgroundColor: Colors.errorSubtle,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  logoutText: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.semibold,
    color: Colors.error,
  },
});

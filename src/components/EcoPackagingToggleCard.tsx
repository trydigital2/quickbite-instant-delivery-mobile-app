import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { colors, spacing, typography, borderRadius } from '../theme';
import { calculateEcoPackagingImpact } from '../utils/ecoPackagingEngine';

export const EcoPackagingToggleCard: React.FC = () => {
  const [skipCutlery, setSkipCutlery] = useState(true);
  const [reusableBag, setReusableBag] = useState(false);

  const impact = calculateEcoPackagingImpact(skipCutlery, reusableBag, 3);

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>🌱 ZERO-PLASTIC PREFERENCE</Text>
        </View>
        <Text style={styles.ptsText}>+{impact.greenRewardPoints} BiteCoins</Text>
      </View>

      <Text style={styles.title}>Cutlery-Free & Reusable Crate</Text>
      <Text style={styles.subtitle}>
        Saving {impact.plasticGramsSaved}g plastic & {impact.co2GramsSaved}g CO2 on this order
      </Text>

      <View style={styles.toggles}>
        <TouchableOpacity
          style={[styles.toggleRow, skipCutlery && styles.toggleRowActive]}
          onPress={() => setSkipCutlery(!skipCutlery)}
          activeOpacity={0.8}
        >
          <Text style={styles.toggleLabel}>
            {skipCutlery ? '✓ ' : ''}Skip Plastic Cutlery & Napkins (+5 Coins)
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toggleRow, reusableBag && styles.toggleRowActive]}
          onPress={() => setReusableBag(!reusableBag)}
          activeOpacity={0.8}
        >
          <Text style={styles.toggleLabel}>
            {reusableBag ? '✓ ' : ''}Returnable Insulated Bag (+15 Coins)
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.base,
    marginVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  badge: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
    color: '#059669',
  },
  ptsText: {
    fontSize: typography.fontSize.xs,
    color: colors.accent,
    fontWeight: typography.fontWeight.bold,
  },
  title: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginTop: spacing.xs,
  },
  subtitle: {
    fontSize: typography.fontSize.xs,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  toggles: {
    gap: 8,
  },
  toggleRow: {
    backgroundColor: colors.surfaceSecondary,
    padding: spacing.sm,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  toggleRowActive: {
    backgroundColor: '#ECFDF5',
    borderColor: colors.accent,
  },
  toggleLabel: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
});

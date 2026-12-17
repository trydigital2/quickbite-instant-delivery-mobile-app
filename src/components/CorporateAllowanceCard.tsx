import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { colors, spacing, typography, borderRadius } from '../theme';
import {
  calculateCorporateAllowanceSplit,
  getSampleCorporateProfile,
} from '../utils/corporateMealEngine';

export const CorporateAllowanceCard: React.FC = () => {
  const profile = getSampleCorporateProfile();
  const split = calculateCorporateAllowanceSplit(41000, profile); // ₹410 lunch order

  const handleBillToCompany = () => {
    Alert.alert(
      'Corporate GST Invoice Generated',
      `₹${(split.corporateCoveredPaise / 100).toFixed(0)} billed to ${profile.companyName} (${profile.companyGstin}). Personal UPI copay: ₹${(split.personalCopayPaise / 100).toFixed(0)}.`
    );
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>🏢 WORK MEAL ALLOWANCE</Text>
        </View>
        <Text style={styles.costCenter}>{profile.costCenterCode}</Text>
      </View>

      <Text style={styles.title}>{profile.companyName}</Text>
      <Text style={styles.subtitle}>GSTIN: {profile.companyGstin} • Automated expense sync</Text>

      <View style={styles.metricsRow}>
        <View style={styles.metricCol}>
          <Text style={styles.metricLabel}>Company Pays</Text>
          <Text style={[styles.metricVal, { color: colors.accent }]}>
            ₹{(split.corporateCoveredPaise / 100).toFixed(0)}
          </Text>
        </View>
        <View style={styles.metricCol}>
          <Text style={styles.metricLabel}>Personal Copay</Text>
          <Text style={styles.metricVal}>₹{(split.personalCopayPaise / 100).toFixed(0)}</Text>
        </View>
        <View style={styles.metricCol}>
          <Text style={styles.metricLabel}>GST ITC</Text>
          <Text style={styles.metricVal}>₹{(split.inputTaxCreditGstPaise / 100).toFixed(0)}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.billBtn} onPress={handleBillToCompany} activeOpacity={0.8}>
        <Text style={styles.billBtnText}>Apply Allowance & Download GST Invoice</Text>
      </TouchableOpacity>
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
    backgroundColor: '#EEF2FF',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
    color: '#4F46E5',
  },
  costCenter: {
    fontSize: typography.fontSize.xs,
    color: colors.textMuted,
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
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.surfaceSecondary,
    padding: spacing.sm,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
  },
  metricCol: {
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 9,
    color: colors.textMuted,
    textTransform: 'uppercase',
  },
  metricVal: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginTop: 2,
  },
  billBtn: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  billBtnText: {
    color: colors.white,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
});

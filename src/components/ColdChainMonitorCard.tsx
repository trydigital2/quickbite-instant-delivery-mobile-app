import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { colors, spacing, typography, borderRadius } from '../theme';
import {
  ColdChainSku,
  evaluateColdChainCompliance,
  getSampleColdChainSkus,
} from '../utils/coldChainInventoryEngine';

export const ColdChainMonitorCard: React.FC = () => {
  const [skus] = useState<ColdChainSku[]>(getSampleColdChainSkus());
  const summary = evaluateColdChainCompliance('HUB-GGN-14', 'CyberCity Dark Store #14', skus);

  const handleVerifySeal = () => {
    Alert.alert(
      'Thermal Seal Verified ❄️',
      `${summary.hubName}: ${summary.overallCompliancePercent}% cold-chain compliant across ${skus.length} zones.`
    );
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>❄️ COLD-CHAIN VERIFIED</Text>
        </View>
        <Text style={styles.hubText}>{summary.hubId}</Text>
      </View>

      <Text style={styles.title}>{summary.hubName}</Text>
      <Text style={styles.subtitle}>
        {summary.overallCompliancePercent}% SLA compliance • {summary.dispatchReadySkus} SKUs ready
      </Text>

      <View style={styles.skuList}>
        {skus.map((sku) => (
          <View key={sku.skuId} style={styles.skuRow}>
            <View style={styles.skuInfo}>
              <Text style={styles.skuName}>{sku.name}</Text>
              <Text style={styles.skuMeta}>
                Stock: {sku.stockUnits - sku.reservedUnits} avail • {sku.zone}
              </Text>
            </View>
            <Text style={styles.tempBadge}>{sku.currentTempC}°C</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.verifyBtn} onPress={handleVerifySeal} activeOpacity={0.8}>
        <Text style={styles.verifyBtnText}>Verify Insulated Bag Thermal Seal</Text>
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
    backgroundColor: '#ECFEFF',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
    color: '#0891B2',
  },
  hubText: {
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
  skuList: {
    gap: 8,
    marginBottom: spacing.md,
  },
  skuRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surfaceSecondary,
    padding: spacing.sm,
    borderRadius: borderRadius.md,
  },
  skuInfo: {
    flex: 1,
  },
  skuName: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  skuMeta: {
    fontSize: 10,
    color: colors.textSecondary,
    marginTop: 2,
  },
  tempBadge: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.heavy,
    color: '#0891B2',
  },
  verifyBtn: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  verifyBtnText: {
    color: colors.white,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
});

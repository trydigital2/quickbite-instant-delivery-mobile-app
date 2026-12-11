import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { colors, spacing, typography, borderRadius } from '../theme';
import {
  computeFlashMarkdownPrice,
  getSampleFlashDeals,
} from '../utils/flashDealsEngine';

export const FlashDealsCarouselCard: React.FC = () => {
  const [deals] = useState(() => getSampleFlashDeals().map(computeFlashMarkdownPrice));

  const handleClaim = (title: string, pricePaise: number) => {
    Alert.alert('Flash Deal Claimed ⚡', `Added "${title}" to cart for ₹${(pricePaise / 100).toFixed(0)}.`);
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>⚡ ZERO-WASTE FLASH DEALS</Text>
        </View>
        <Text style={styles.liveText}>Up to 50% OFF</Text>
      </View>

      <Text style={styles.title}>Hyperlocal Closing-Hour Markdowns</Text>
      <Text style={styles.subtitle}>Fresh surplus inventory discounted near you</Text>

      <View style={styles.list}>
        {deals.map((d) => (
          <View key={d.dealId} style={styles.dealRow}>
            <View style={styles.dealInfo}>
              <Text style={styles.dealTitle}>{d.title}</Text>
              <Text style={styles.dealMeta}>
                {d.merchantName} • {d.minutesUntilExpiry}m left • {d.unitsRemaining} left
              </Text>
            </View>
            <TouchableOpacity
              style={styles.claimBtn}
              onPress={() => handleClaim(d.title, d.discountedPricePaise)}
              activeOpacity={0.8}
            >
              <Text style={styles.claimBtnText}>
                ₹{(d.discountedPricePaise / 100).toFixed(0)} (-{d.discountPercent}%)
              </Text>
            </TouchableOpacity>
          </View>
        ))}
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
    backgroundColor: '#FEF2F2',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
    color: '#DC2626',
  },
  liveText: {
    fontSize: typography.fontSize.xs,
    color: colors.primary,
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
  list: {
    gap: 8,
  },
  dealRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surfaceSecondary,
    padding: spacing.sm,
    borderRadius: borderRadius.md,
  },
  dealInfo: {
    flex: 1,
    paddingRight: 8,
  },
  dealTitle: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  dealMeta: {
    fontSize: 10,
    color: colors.textSecondary,
    marginTop: 2,
  },
  claimBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: borderRadius.md,
  },
  claimBtnText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: typography.fontWeight.bold,
  },
});

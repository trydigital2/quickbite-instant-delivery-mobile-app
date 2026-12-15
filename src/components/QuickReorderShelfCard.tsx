import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { colors, spacing, typography, borderRadius } from '../theme';
import {
  getSampleHabitFavorites,
  rankReorderRecommendations,
} from '../utils/habitReorderEngine';

export const QuickReorderShelfCard: React.FC = () => {
  const ranked = rankReorderRecommendations(getSampleHabitFavorites(), 'LUNCH');

  const handleInstantReorder = (dishName: string, pricePaise: number) => {
    Alert.alert(
      '1-Tap Express Reorder Placed',
      `"${dishName}" added to instant checkout (₹${(pricePaise / 100).toFixed(0)}).`
    );
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>🔁 1-TAP HABIT REORDER</Text>
        </View>
        <Text style={styles.slotText}>Lunch Favorites</Text>
      </View>

      <Text style={styles.title}>Your Frequent Express Picks</Text>
      <Text style={styles.subtitle}>Ranked by 30-day order frequency & time-of-day affinity</Text>

      <View style={styles.list}>
        {ranked.map((item) => (
          <View key={item.dishId} style={styles.row}>
            <View style={styles.info}>
              <Text style={styles.dishName}>{item.dishName}</Text>
              <Text style={styles.meta}>
                {item.restaurantName} • Ordered {item.orderCountLast30Days}x this month
              </Text>
            </View>
            <TouchableOpacity
              style={styles.reorderBtn}
              onPress={() => handleInstantReorder(item.dishName, item.pricePaise)}
              activeOpacity={0.8}
            >
              <Text style={styles.reorderText}>₹{(item.pricePaise / 100).toFixed(0)} +</Text>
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
    backgroundColor: '#FFF7ED',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
  },
  slotText: {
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
  list: {
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surfaceSecondary,
    padding: spacing.sm,
    borderRadius: borderRadius.md,
  },
  info: {
    flex: 1,
    paddingRight: 8,
  },
  dishName: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  meta: {
    fontSize: 10,
    color: colors.textSecondary,
    marginTop: 2,
  },
  reorderBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: borderRadius.md,
  },
  reorderText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: typography.fontWeight.bold,
  },
});

import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { colors, spacing, typography, borderRadius } from '../theme';
import {
  BatchStop,
  calculateBatchClusterEfficiency,
  getSampleBatchStops,
} from '../utils/batchDispatchEngine';

export const BatchDispatchClusterCard: React.FC = () => {
  const [stops, setStops] = useState<BatchStop[]>(getSampleBatchStops());
  const efficiency = calculateBatchClusterEfficiency(stops);

  const handleMarkPicked = (stopId: string) => {
    setStops((prev) => prev.map((s) => (s.stopId === stopId ? { ...s, isPickedUp: true } : s)));
    Alert.alert('Batch Stop Updated', `Stop ${stopId} marked complete in courier route.`);
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>🛵 BATCHED ROUTE CLUSTER</Text>
        </View>
        <Text style={styles.savedText}>-{efficiency.distanceSavedPercent}% distance</Text>
      </View>

      <Text style={styles.title}>Multi-Kitchen Batch Dispatch</Text>
      <Text style={styles.subtitle}>
        {efficiency.totalRouteKm} km route • {efficiency.estimatedClusterMinutes} mins total • {efficiency.co2GramsSaved}g CO2 saved
      </Text>

      <View style={styles.stopList}>
        {stops.map((s) => (
          <View key={s.stopId} style={styles.stopRow}>
            <View style={styles.stopInfo}>
              <Text style={styles.stopName}>{s.outletName}</Text>
              <Text style={styles.stopMeta}>
                Order #{s.orderId} • +{s.distanceFromPrevKm} km
              </Text>
            </View>
            <TouchableOpacity
              style={[styles.pickBtn, s.isPickedUp && styles.pickBtnDone]}
              disabled={s.isPickedUp}
              onPress={() => handleMarkPicked(s.stopId)}
            >
              <Text style={styles.pickBtnText}>{s.isPickedUp ? '✓ Done' : 'Mark Stop'}</Text>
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
  savedText: {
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
  stopList: {
    gap: 8,
  },
  stopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surfaceSecondary,
    padding: spacing.sm,
    borderRadius: borderRadius.md,
  },
  stopInfo: {
    flex: 1,
  },
  stopName: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  stopMeta: {
    fontSize: 10,
    color: colors.textSecondary,
    marginTop: 2,
  },
  pickBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: borderRadius.md,
  },
  pickBtnDone: {
    backgroundColor: colors.accent,
  },
  pickBtnText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
  },
});

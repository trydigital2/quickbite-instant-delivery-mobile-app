export type StorageZone = 'FROZEN_MINUS_18C' | 'CHILLED_4C' | 'AMBIENT_22C';

export interface ColdChainSku {
  skuId: string;
  name: string;
  zone: StorageZone;
  currentTempC: number;
  maxSafeTempC: number;
  stockUnits: number;
  reservedUnits: number;
  shelfLifeHoursLeft: number;
}

export interface DarkStoreTelemetrySummary {
  hubId: string;
  hubName: string;
  overallCompliancePercent: number;
  excursionAlertsCount: number;
  dispatchReadySkus: number;
}

/**
 * Evaluates dark-store cold-chain compliance and available fulfillment stock.
 */
export function evaluateColdChainCompliance(
  hubId: string,
  hubName: string,
  skus: ColdChainSku[]
): DarkStoreTelemetrySummary {
  const excursionAlertsCount = skus.filter((s) => s.currentTempC > s.maxSafeTempC).length;
  const dispatchReadySkus = skus.filter(
    (s) => s.stockUnits - s.reservedUnits > 0 && s.currentTempC <= s.maxSafeTempC
  ).length;

  const overallCompliancePercent =
    skus.length > 0
      ? Math.round(((skus.length - excursionAlertsCount) / skus.length) * 100)
      : 100;

  return {
    hubId,
    hubName,
    overallCompliancePercent,
    excursionAlertsCount,
    dispatchReadySkus,
  };
}

export function getSampleColdChainSkus(): ColdChainSku[] {
  return [
    {
      skuId: 'SKU-ICE-101',
      name: 'Belgian Dark Chocolate Gelato (500ml)',
      zone: 'FROZEN_MINUS_18C',
      currentTempC: -18.6,
      maxSafeTempC: -15.0,
      stockUnits: 42,
      reservedUnits: 6,
      shelfLifeHoursLeft: 720,
    },
    {
      skuId: 'SKU-DAIRY-204',
      name: 'Artisanal Greek Yogurt & Berry Parfait',
      zone: 'CHILLED_4C',
      currentTempC: 3.4,
      maxSafeTempC: 5.0,
      stockUnits: 28,
      reservedUnits: 4,
      shelfLifeHoursLeft: 48,
    },
  ];
}

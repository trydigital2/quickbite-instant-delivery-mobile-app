export interface BatchStop {
  stopId: string;
  outletName: string;
  orderId: string;
  distanceFromPrevKm: number;
  prepWaitMinutes: number;
  isPickedUp: boolean;
}

export interface BatchClusterEfficiency {
  totalStops: number;
  totalRouteKm: number;
  singleOrderBaselineKm: number;
  distanceSavedPercent: number;
  estimatedClusterMinutes: number;
  co2GramsSaved: number;
}

/**
 * Evaluates multi-kitchen rider route clustering efficiency against separate dispatches.
 */
export function calculateBatchClusterEfficiency(stops: BatchStop[]): BatchClusterEfficiency {
  const totalRouteKm = Math.round(
    stops.reduce((acc, s) => acc + s.distanceFromPrevKm, 0) * 10
  ) / 10;
  const singleOrderBaselineKm = Math.round(totalRouteKm * 1.48 * 10) / 10;
  const distanceSavedPercent =
    singleOrderBaselineKm > 0
      ? Math.round(((singleOrderBaselineKm - totalRouteKm) / singleOrderBaselineKm) * 100)
      : 0;

  const totalWait = stops.reduce((acc, s) => acc + s.prepWaitMinutes, 0);
  const transitMinutes = Math.round((totalRouteKm / 22) * 60);
  const estimatedClusterMinutes = transitMinutes + totalWait;
  const co2GramsSaved = Math.round((singleOrderBaselineKm - totalRouteKm) * 42);

  return {
    totalStops: stops.length,
    totalRouteKm,
    singleOrderBaselineKm,
    distanceSavedPercent,
    estimatedClusterMinutes,
    co2GramsSaved,
  };
}

export function getSampleBatchStops(): BatchStop[] {
  return [
    { stopId: 'STP-1', outletName: 'Chaayos Chai & Snacks', orderId: 'QB-8812', distanceFromPrevKm: 1.1, prepWaitMinutes: 2, isPickedUp: true },
    { stopId: 'STP-2', outletName: 'Biryani Blues Express', orderId: 'QB-8819', distanceFromPrevKm: 0.7, prepWaitMinutes: 3, isPickedUp: false },
    { stopId: 'STP-3', outletName: 'Customer Drop #1 (Palm Springs)', orderId: 'QB-8812', distanceFromPrevKm: 1.9, prepWaitMinutes: 0, isPickedUp: false },
  ];
}

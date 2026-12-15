export interface PastOrderFrequency {
  dishId: string;
  dishName: string;
  restaurantName: string;
  pricePaise: number;
  orderCountLast30Days: number;
  preferredTimeSlot: 'BREAKFAST' | 'LUNCH' | 'DINNER' | 'LATE_NIGHT';
}

/**
 * Ranks repeat favorites by frequency and time-of-day affinity for 1-tap reordering.
 */
export function rankReorderRecommendations(
  history: PastOrderFrequency[],
  currentSlot: PastOrderFrequency['preferredTimeSlot']
): PastOrderFrequency[] {
  return [...history].sort((a, b) => {
    const scoreA = a.orderCountLast30Days * (a.preferredTimeSlot === currentSlot ? 1.5 : 1);
    const scoreB = b.orderCountLast30Days * (b.preferredTimeSlot === currentSlot ? 1.5 : 1);
    return scoreB - scoreA;
  });
}

export function getSampleHabitFavorites(): PastOrderFrequency[] {
  return [
    {
      dishId: 'FAV-1',
      dishName: 'Paneer Tikka Subwich + Cold Brew',
      restaurantName: 'FreshMenu Studio',
      pricePaise: 32900,
      orderCountLast30Days: 9,
      preferredTimeSlot: 'LUNCH',
    },
    {
      dishId: 'FAV-2',
      dishName: 'Classic Masala Chai Flask (4 Cups)',
      restaurantName: 'Chaayos Express',
      pricePaise: 24900,
      orderCountLast30Days: 14,
      preferredTimeSlot: 'BREAKFAST',
    },
  ];
}

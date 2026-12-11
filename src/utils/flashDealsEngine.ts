export interface FlashDealItem {
  dealId: string;
  title: string;
  merchantName: string;
  mrpPaise: number;
  minutesUntilExpiry: number;
  unitsRemaining: number;
}

export interface ComputedFlashOffer extends FlashDealItem {
  discountedPricePaise: number;
  discountPercent: number;
  urgencyTier: 'LAST_CALL' | 'EXPIRING_SOON' | 'FRESH_DROP';
}

/**
 * Computes progressive flash markdown discounts based on remaining shelf-life minutes.
 */
export function computeFlashMarkdownPrice(item: FlashDealItem): ComputedFlashOffer {
  let discountPercent = 20;
  let urgencyTier: 'LAST_CALL' | 'EXPIRING_SOON' | 'FRESH_DROP' = 'FRESH_DROP';

  if (item.minutesUntilExpiry <= 30) {
    discountPercent = 50;
    urgencyTier = 'LAST_CALL';
  } else if (item.minutesUntilExpiry <= 90) {
    discountPercent = 35;
    urgencyTier = 'EXPIRING_SOON';
  }

  const discountedPricePaise = Math.round(item.mrpPaise * (1 - discountPercent / 100));

  return {
    ...item,
    discountedPricePaise,
    discountPercent,
    urgencyTier,
  };
}

export function getSampleFlashDeals(): FlashDealItem[] {
  return [
    {
      dealId: 'FD-101',
      title: 'Artisan Sourdough & Croissant Box (4 pcs)',
      merchantName: 'Theobroma Express Kitchen',
      mrpPaise: 48000,
      minutesUntilExpiry: 25,
      unitsRemaining: 3,
    },
    {
      dealId: 'FD-102',
      title: 'Fresh Cold-Pressed Valencia Orange Juice (1L)',
      merchantName: 'QuickBite Fresh Hub',
      mrpPaise: 24000,
      minutesUntilExpiry: 75,
      unitsRemaining: 6,
    },
  ];
}

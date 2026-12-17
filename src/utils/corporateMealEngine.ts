export interface CorporateAllowanceProfile {
  companyName: string;
  companyGstin: string;
  dailyAllowancePaise: number;
  usedTodayPaise: number;
  costCenterCode: string;
}

export interface CorporateSplitResult {
  corporateCoveredPaise: number;
  personalCopayPaise: number;
  inputTaxCreditGstPaise: number;
  remainingDailyAllowancePaise: number;
}

/**
 * Splits a corporate meal order between company tax-exempt allowance and employee personal UPI copay.
 */
export function calculateCorporateAllowanceSplit(
  orderTotalPaise: number,
  profile: CorporateAllowanceProfile
): CorporateSplitResult {
  const availableToday = Math.max(0, profile.dailyAllowancePaise - profile.usedTodayPaise);
  const corporateCoveredPaise = Math.min(orderTotalPaise, availableToday);
  const personalCopayPaise = Math.max(0, orderTotalPaise - corporateCoveredPaise);
  const inputTaxCreditGstPaise = Math.round((corporateCoveredPaise * 5) / 105);
  const remainingDailyAllowancePaise = availableToday - corporateCoveredPaise;

  return {
    corporateCoveredPaise,
    personalCopayPaise,
    inputTaxCreditGstPaise,
    remainingDailyAllowancePaise,
  };
}

export function getSampleCorporateProfile(): CorporateAllowanceProfile {
  return {
    companyName: 'Trydigital Solutions Pvt Ltd',
    companyGstin: '07AAACT2727Q1ZW',
    dailyAllowancePaise: 45000, // ₹450/day
    usedTodayPaise: 12000,
    costCenterCode: 'ENG-MOBILE-04',
  };
}

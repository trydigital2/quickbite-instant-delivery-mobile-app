export interface EcoPackagingImpact {
  skipCutlery: boolean;
  useReusableBagReturn: boolean;
  plasticGramsSaved: number;
  co2GramsSaved: number;
  greenRewardPoints: number;
}

/**
 * Calculates single-use plastic & carbon reduction for eco-friendly delivery preferences.
 */
export function calculateEcoPackagingImpact(
  skipCutlery: boolean,
  useReusableBagReturn: boolean,
  orderItemCount: number = 3
): EcoPackagingImpact {
  const cutleryPlasticGrams = skipCutlery ? 18 : 0;
  const bagPlasticGrams = useReusableBagReturn ? 24 + orderItemCount * 6 : 0;
  const plasticGramsSaved = cutleryPlasticGrams + bagPlasticGrams;
  const co2GramsSaved = Math.round(plasticGramsSaved * 3.1);
  const greenRewardPoints = (skipCutlery ? 5 : 0) + (useReusableBagReturn ? 15 : 0);

  return {
    skipCutlery,
    useReusableBagReturn,
    plasticGramsSaved,
    co2GramsSaved,
    greenRewardPoints,
  };
}

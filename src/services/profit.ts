export interface TripCostInput {
  grossRate: number;
  loadedMiles: number;
  deadheadMiles: number;
  mpg: number;
  fuelPricePerGallon: number;
  rentalDailyCost?: number;
  rentalDays?: number;
  tolls?: number;
  insurance?: number;
  otherCosts?: number;
}

export function estimateTripProfit(input: TripCostInput) {
  const values = [input.grossRate, input.loadedMiles, input.deadheadMiles, input.mpg, input.fuelPricePerGallon];
  if (values.some(v => !Number.isFinite(v) || v < 0) || input.mpg <= 0) {
    throw new Error("Enter valid non-negative trip values and an MPG greater than zero.");
  }
  const miles = input.loadedMiles + input.deadheadMiles;
  const fuel = miles / input.mpg * input.fuelPricePerGallon;
  const rental = (input.rentalDailyCost ?? 0) * (input.rentalDays ?? 0);
  const costs = fuel + rental + (input.tolls ?? 0) + (input.insurance ?? 0) + (input.otherCosts ?? 0);
  return { totalMiles: miles, fuelCost: round(fuel), rentalCost: round(rental), estimatedCosts: round(costs), estimatedProfit: round(input.grossRate - costs), profitPerMile: miles ? round((input.grossRate - costs) / miles) : 0, disclaimer: "Estimate only. Add all actual operating costs before accepting a load." };
}
const round = (n: number) => Math.round(n * 100) / 100;

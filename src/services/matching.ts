export interface TruckProfile {
  truckType: string;
  payloadLbs?: number;
  cargoLengthFt?: number;
  cargoWidthFt?: number;
  cargoHeightFt?: number;
}
export interface LoadProfile {
  equipmentType: string;
  weightLbs?: number;
  lengthFt?: number;
  widthFt?: number;
  heightFt?: number;
}
export function checkCompatibility(truck: TruckProfile, load: LoadProfile) {
  const reasons: string[] = [];
  if (truck.truckType.toLowerCase() !== load.equipmentType.toLowerCase()) reasons.push("Equipment type does not match.");
  for (const [label, capacity, requirement] of [
    ["payload", truck.payloadLbs, load.weightLbs],
    ["length", truck.cargoLengthFt, load.lengthFt],
    ["width", truck.cargoWidthFt, load.widthFt],
    ["height", truck.cargoHeightFt, load.heightFt]
  ] as const) {
    if (capacity != null && requirement != null && requirement > capacity) reasons.push(`Load exceeds truck ${label} capacity.`);
  }
  return { compatible: reasons.length === 0, reasons };
}

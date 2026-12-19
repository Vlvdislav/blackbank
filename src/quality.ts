type Connection = {
  effectiveType?: string;
  downlink?: number;
  saveData?: boolean;
};
const device = navigator as Navigator & {
  connection?: Connection;
  deviceMemory?: number;
};

// Some browsers expose neither a network type nor a downlink estimate.
// Use only actual, uncached same-origin transfers as a second signal.
const entry = performance
  .getEntriesByType("resource")
  .find(
    (item) => item.name.includes("/assets/index-") && item.name.endsWith(".js"),
  ) as PerformanceResourceTiming | undefined;
const duration = entry ? entry.responseEnd - entry.responseStart : 0;
const slowTransfer =
  !!entry &&
  entry.transferSize > 64000 &&
  duration > 450 &&
  (entry.transferSize * 8) / duration < 2000;
export function limited() {
  const c = device.connection;
  return !!(
    c?.saveData ||
    /2g|3g/.test(c?.effectiveType ?? "") ||
    (c?.downlink ?? 10) < 2 ||
    slowTransfer
  );
}
export function economical() {
  return (
    limited() ||
    (device.deviceMemory ?? 8) <= 4 ||
    (device.hardwareConcurrency || 8) <= 4
  );
}

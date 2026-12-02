import type { GpuLabel } from "@/lib/gpu-map";

/**
 * Azure's Retail Prices API lists a few SKUs (mostly in eastus3) at fractions of
 * a cent per hour. No GPU VM rents for under $0.05/hr, so treat those as bad data.
 */
export function isPlausibleAzurePrice(gpu: string, price: number): boolean {
  if (!Number.isFinite(price)) return false;
  return gpu.startsWith("CPU") ? price >= 0.005 : price >= 0.05;
}

/** The Vast scraper runs hourly and never deletes rows; anything older is a gone offer. */
export const VAST_MAX_AGE_MS = 6 * 60 * 60 * 1000;

export function isFreshVastRow(fetchedAt: string | null | undefined, now = Date.now()): boolean {
  if (!fetchedAt) return false;
  const t = Date.parse(fetchedAt);
  return Number.isFinite(t) && now - t <= VAST_MAX_AGE_MS;
}

/**
 * Vast names cards "A100 PCIE" / "A100 SXM4" without the memory size, and older
 * scraper runs labelled every bare A100 as 80GB. Use the reported VRAM instead.
 */
export function correctVastA100(gpu: GpuLabel, gpuRamMb: number | null | undefined): GpuLabel {
  if (gpu === "A100 80GB" && gpuRamMb != null && Number(gpuRamMb) < 60000) return "A100 40GB";
  return gpu;
}

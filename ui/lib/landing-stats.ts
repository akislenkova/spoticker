import type { CellData, MatrixColumn, MatrixData } from "@/lib/matrix";
import type { GpuLabel } from "@/lib/gpu-map";

export const CLOUD_NAMES: Record<MatrixColumn["cloud"], string> = {
  aws: "AWS",
  azure: "Azure",
  gcp: "GCP",
  runpod: "RunPod",
  vast: "Vast.ai",
  coreweave: "CoreWeave",
  nebius: "Nebius",
};

export type CheapestPick = {
  gpu: GpuLabel;
  price: number;
  cloud: string;
  region: string;
  risk: CellData["color"];
  offers: number;
};

const RISK_ORDER = ["green", "yellow"] as const;

/**
 * Cheapest per-GPU/hr spot price for each GPU, across every provider and region,
 * preferring low-risk offers (then medium, then anything) so the pick is one
 * that is likely to stay up.
 */
export function cheapestByGpu(data: MatrixData, gpus: GpuLabel[]): CheapestPick[] {
  const picks: CheapestPick[] = [];
  for (const gpu of gpus) {
    const row = data.rows.find((r) => r.gpu === gpu);
    if (!row) continue;
    const offers: CheapestPick[] = [];
    for (const col of data.columns) {
      const cell = row.cells[col.key];
      // A few Azure SKUs come through priced at 0; they are not real offers.
      if (!cell || cell.price == null || cell.price < 0.01) continue;
      offers.push({
        gpu,
        price: cell.price,
        cloud: CLOUD_NAMES[col.cloud],
        region: col.region,
        risk: cell.color,
        offers: 0,
      });
    }
    if (offers.length === 0) continue;
    const pool =
      RISK_ORDER.map((r) => offers.filter((o) => o.risk === r)).find((o) => o.length > 0) ?? offers;
    const best = pool.reduce((a, b) => (b.price < a.price ? b : a));
    picks.push({ ...best, offers: offers.length });
  }
  return picks;
}

export function matrixCounts(data: MatrixData) {
  const providers = new Set(data.columns.map((c) => c.cloud)).size;
  const regions = data.columns.length;
  let prices = 0;
  for (const row of data.rows) {
    for (const cell of Object.values(row.cells)) if (cell.price != null) prices += 1;
  }
  return { providers, regions, prices, gpus: data.rows.length };
}

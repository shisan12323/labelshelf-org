export interface CreditPack {
  id: "maker" | "kitchen" | "brand";
  name: string;
  priceUsd: number;
  priceCents: number;
  credits: number;
  perExportCents: number;
  tagline: string;
  badge?: string;
  features: string[];
}

export const CREDIT_PACKS: CreditPack[] = [
  {
    id: "maker",
    name: "Maker Pack",
    priceUsd: 9,
    priceCents: 900,
    credits: 30,
    perExportCents: 30,
    tagline: "For cottage food bakers, candle studios, and weekend market jars.",
    features: [
      "30 clean 300 DPI print exports (never expire)",
      "Avery 5160, 5163, 5164, L7160 & A-One 28912 sheets",
      "Unwatermarked SVG & print-ready PDF imposition",
      "Save up to 30 formulas in your recipe library",
    ],
  },
  {
    id: "kitchen",
    name: "Kitchen Pack",
    priceUsd: 24,
    priceCents: 2400,
    credits: 100,
    perExportCents: 24,
    tagline: "For small-batch specialty food lines, soap ateliers, and roasteries.",
    badge: "Most Popular",
    features: [
      "100 clean 300 DPI print exports (never expire)",
      "All US FDA, EU LMIV, Japan, ASTM, CLP, INCI & ISO modes",
      "High-resolution vector SVG + multi-up sticker sheet PDFs",
      "Cloud recipe backup & batch allergen declaration checks",
    ],
  },
  {
    id: "brand",
    name: "Brand Pack",
    priceUsd: 59,
    priceCents: 5900,
    credits: 300,
    perExportCents: 20,
    tagline: "For multi-SKU artisanal brands exporting across US, EU, and Japan.",
    features: [
      "300 clean 300 DPI print exports (never expire)",
      "Priority SKU versioning across all 6 label languages",
      "Unlimited cloud recipe archiving & R2 PDF retrieval",
      "Commercial print license for retail & wholesale packaging",
    ],
  },
];

export function getCreditPack(packId: string): CreditPack | undefined {
  return CREDIT_PACKS.find((p) => p.id === packId);
}

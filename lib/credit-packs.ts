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
    priceUsd: 19,
    priceCents: 1900,
    credits: 15,
    perExportCents: 127,
    tagline: "Beats $29 single-label fees — covers 15 clean SKUs for cottage food, candle, or Etsy launches.",
    features: [
      "15 clean 300 DPI print exports (never expire)",
      "Avery 5160, 5163, 5164, L7160 & A-One 28912 sheets",
      "Unwatermarked vector SVG + multi-up print PDFs",
      "7-Day 100% Money-Back Guarantee · Zero Subscription",
    ],
  },
  {
    id: "kitchen",
    name: "Kitchen Pack",
    priceUsd: 39,
    priceCents: 3900,
    credits: 60,
    perExportCents: 65,
    tagline: "Most popular for small-batch food brands, FBA sellers, and soap/candle studios.",
    badge: "Most Popular",
    features: [
      "60 clean 300 DPI print exports ($0.65/label · permanent)",
      "All US FDA, EU LMIV, UK, CA, AU, JP, FBA, GPSR, GHS & DPP builders",
      "Scalable vector SVG + Avery / A-One press-ready sheets",
      "Cloud recipe backup & automatic allergen bolding",
    ],
  },
  {
    id: "brand",
    name: "Brand Pack",
    priceUsd: 89,
    priceCents: 8900,
    credits: 250,
    perExportCents: 36,
    tagline: "For multi-SKU artisanal brands & exporters shipping across US, EU, UK, and Japan.",
    badge: "Best Value",
    features: [
      "250 clean 300 DPI print exports ($0.36/label · permanent)",
      "All 11 EU & Nordic languages + compliance barcode/QR suites",
      "Unlimited cloud recipe archiving & R2 PDF retrieval",
      "Commercial packaging license · Zero recurring monthly fees",
    ],
  },
];

export function getCreditPack(packId: string): CreditPack | undefined {
  return CREDIT_PACKS.find((p) => p.id === packId);
}

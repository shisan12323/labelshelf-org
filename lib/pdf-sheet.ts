import { PDFDocument, rgb } from "pdf-lib";

export type SheetTemplateId =
  | "single"
  | "avery-5160"
  | "avery-5163"
  | "avery-5164"
  | "avery-l7160"
  | "aone-28912";

export interface SheetTemplateSpec {
  id: SheetTemplateId;
  name: string;
  region: string;
  paper: "US Letter" | "A4" | "Custom";
  perSheet: number;
  pageWidthPt: number;
  pageHeightPt: number;
  cols: number;
  rows: number;
  labelWidthPt: number;
  labelHeightPt: number;
  marginLeftPt: number;
  marginTopPt: number;
  hGapPt: number;
  vGapPt: number;
  dimensionsLabel: string;
}

const MM_TO_PT = 72 / 25.4;
const IN_TO_PT = 72;

export const SHEET_TEMPLATES: SheetTemplateSpec[] = [
  {
    id: "single",
    name: "Single Label (300 DPI)",
    region: "Global",
    paper: "Custom",
    perSheet: 1,
    pageWidthPt: 4 * IN_TO_PT,
    pageHeightPt: 6 * IN_TO_PT,
    cols: 1,
    rows: 1,
    labelWidthPt: 3.5 * IN_TO_PT,
    labelHeightPt: 5.5 * IN_TO_PT,
    marginLeftPt: 0.25 * IN_TO_PT,
    marginTopPt: 0.25 * IN_TO_PT,
    hGapPt: 0,
    vGapPt: 0,
    dimensionsLabel: "3.5 × 5.5 in",
  },
  {
    id: "avery-5160",
    name: "Avery 5160 (30-up)",
    region: "US / CA",
    paper: "US Letter",
    perSheet: 30,
    pageWidthPt: 8.5 * IN_TO_PT,
    pageHeightPt: 11 * IN_TO_PT,
    cols: 3,
    rows: 10,
    labelWidthPt: 2.625 * IN_TO_PT,
    labelHeightPt: 1.0 * IN_TO_PT,
    marginLeftPt: 0.1875 * IN_TO_PT,
    marginTopPt: 0.5 * IN_TO_PT,
    hGapPt: 0.125 * IN_TO_PT,
    vGapPt: 0,
    dimensionsLabel: "2.625 × 1 in · US Letter",
  },
  {
    id: "avery-5163",
    name: "Avery 5163 (10-up)",
    region: "US / CA",
    paper: "US Letter",
    perSheet: 10,
    pageWidthPt: 8.5 * IN_TO_PT,
    pageHeightPt: 11 * IN_TO_PT,
    cols: 2,
    rows: 5,
    labelWidthPt: 4.0 * IN_TO_PT,
    labelHeightPt: 2.0 * IN_TO_PT,
    marginLeftPt: 0.156 * IN_TO_PT,
    marginTopPt: 0.5 * IN_TO_PT,
    hGapPt: 0.188 * IN_TO_PT,
    vGapPt: 0,
    dimensionsLabel: "4 × 2 in · US Letter",
  },
  {
    id: "avery-5164",
    name: "Avery 5164 (6-up)",
    region: "US / CA",
    paper: "US Letter",
    perSheet: 6,
    pageWidthPt: 8.5 * IN_TO_PT,
    pageHeightPt: 11 * IN_TO_PT,
    cols: 2,
    rows: 3,
    labelWidthPt: 4.0 * IN_TO_PT,
    labelHeightPt: 3.333 * IN_TO_PT,
    marginLeftPt: 0.156 * IN_TO_PT,
    marginTopPt: 0.5 * IN_TO_PT,
    hGapPt: 0.188 * IN_TO_PT,
    vGapPt: 0,
    dimensionsLabel: "4 × 3.33 in · US Letter",
  },
  {
    id: "avery-l7160",
    name: "Avery L7160 (21-up A4)",
    region: "EU / UK",
    paper: "A4",
    perSheet: 21,
    pageWidthPt: 210 * MM_TO_PT,
    pageHeightPt: 297 * MM_TO_PT,
    cols: 3,
    rows: 7,
    labelWidthPt: 63.5 * MM_TO_PT,
    labelHeightPt: 38.1 * MM_TO_PT,
    marginLeftPt: 7.2 * MM_TO_PT,
    marginTopPt: 15.1 * MM_TO_PT,
    hGapPt: 2.5 * MM_TO_PT,
    vGapPt: 0,
    dimensionsLabel: "63.5 × 38.1 mm · A4",
  },
  {
    id: "aone-28912",
    name: "A-One 28912 (12-up A4)",
    region: "Japan",
    paper: "A4",
    perSheet: 12,
    pageWidthPt: 210 * MM_TO_PT,
    pageHeightPt: 297 * MM_TO_PT,
    cols: 2,
    rows: 6,
    labelWidthPt: 86.4 * MM_TO_PT,
    labelHeightPt: 42.3 * MM_TO_PT,
    marginLeftPt: 18.6 * MM_TO_PT,
    marginTopPt: 21.6 * MM_TO_PT,
    hGapPt: 0,
    vGapPt: 0,
    dimensionsLabel: "86.4 × 42.3 mm · A4",
  },
];

export function getSheetTemplate(id: SheetTemplateId): SheetTemplateSpec {
  return SHEET_TEMPLATES.find((s) => s.id === id) || SHEET_TEMPLATES[0];
}

export async function buildImposedLabelPdf(params: {
  pngBytes: Uint8Array;
  templateId: SheetTemplateId;
  showCutGuides?: boolean;
  title?: string;
}): Promise<Uint8Array> {
  const spec = getSheetTemplate(params.templateId);
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(params.title || `LabelShelf ${spec.name}`);
  pdfDoc.setCreator("LabelShelf (labelshelf.org)");
  pdfDoc.setProducer("LabelShelf 300 DPI Sheet Imposition Engine");

  const page = pdfDoc.addPage([spec.pageWidthPt, spec.pageHeightPt]);
  const embedded = await pdfDoc.embedPng(params.pngBytes);
  const imgDims = embedded.scale(1);

  const pad = 4;

  for (let row = 0; row < spec.rows; row++) {
    for (let col = 0; col < spec.cols; col++) {
      const cellX = spec.marginLeftPt + col * (spec.labelWidthPt + spec.hGapPt);
      const cellTopFromTop = spec.marginTopPt + row * (spec.labelHeightPt + spec.vGapPt);
      const cellY = spec.pageHeightPt - cellTopFromTop - spec.labelHeightPt;

      if (params.showCutGuides) {
        page.drawRectangle({
          x: cellX,
          y: cellY,
          width: spec.labelWidthPt,
          height: spec.labelHeightPt,
          borderColor: rgb(0.84, 0.81, 0.76),
          borderWidth: 0.4,
        });
      }

      const maxW = Math.max(10, spec.labelWidthPt - pad * 2);
      const maxH = Math.max(10, spec.labelHeightPt - pad * 2);
      const scale = Math.min(maxW / imgDims.width, maxH / imgDims.height);
      const drawW = imgDims.width * scale;
      const drawH = imgDims.height * scale;
      const drawX = cellX + (spec.labelWidthPt - drawW) / 2;
      const drawY = cellY + (spec.labelHeightPt - drawH) / 2;

      page.drawImage(embedded, {
        x: drawX,
        y: drawY,
        width: drawW,
        height: drawH,
      });
    }
  }

  return pdfDoc.save();
}

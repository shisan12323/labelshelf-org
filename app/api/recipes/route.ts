import { NextResponse } from "next/server";
import { createGuestAccount, getCurrentUser, randomId } from "@/lib/auth";
import { getD1 } from "@/lib/d1";
import { putStorageObject } from "@/lib/r2";

interface SavedRecipeRecord {
  id: string;
  userId: string;
  title: string;
  category: string;
  jurisdiction: string;
  sheetTemplate: string;
  payloadJson: string;
  r2PdfKey: string;
  createdAt: string;
}

const memRecipes: SavedRecipeRecord[] = [];

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ recipes: [] });
  }
  const db = await getD1();
  if (db) {
    const { results } = await db
      .prepare(
        "SELECT id, title, category, jurisdiction, sheet_template, payload_json, r2_pdf_key, created_at FROM saved_recipes WHERE user_id = ? ORDER BY created_at DESC LIMIT 50"
      )
      .bind(user.id)
      .all<Record<string, unknown>>();
    return NextResponse.json({
      recipes: results.map((r) => ({
        id: String(r.id),
        title: String(r.title),
        category: String(r.category),
        jurisdiction: String(r.jurisdiction),
        sheetTemplate: String(r.sheet_template),
        payloadJson: String(r.payload_json),
        r2PdfKey: String(r.r2_pdf_key || ""),
        createdAt: String(r.created_at),
      })),
    });
  }
  return NextResponse.json({
    recipes: memRecipes.filter((r) => r.userId === user.id).reverse(),
  });
}

export async function POST(request: Request) {
  try {
    let user = await getCurrentUser();
    if (!user) {
      user = await createGuestAccount();
    }
    const body = (await request.json()) as {
      title?: string;
      category?: string;
      jurisdiction?: string;
      sheetTemplate?: string;
      payload?: unknown;
      pdfBase64?: string;
    };

    const id = randomId("rcp");
    const title = (body.title || "Untitled Compliance Label").trim().slice(0, 120);
    const category = body.category || "food";
    const jurisdiction = body.jurisdiction || "fda";
    const sheetTemplate = body.sheetTemplate || "single";
    const payloadJson = JSON.stringify(body.payload || {});
    let r2PdfKey = "";

    if (body.pdfBase64) {
      const bin = atob(body.pdfBase64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const stored = await putStorageObject(`sheets/${user.id}/${id}.pdf`, bytes, "application/pdf");
      r2PdfKey = stored.key;
    }

    const db = await getD1();
    if (db) {
      await db
        .prepare(
          "INSERT INTO saved_recipes (id, user_id, title, category, jurisdiction, sheet_template, payload_json, r2_pdf_key) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
        )
        .bind(id, user.id, title, category, jurisdiction, sheetTemplate, payloadJson, r2PdfKey)
        .run();
    } else {
      memRecipes.push({
        id,
        userId: user.id,
        title,
        category,
        jurisdiction,
        sheetTemplate,
        payloadJson,
        r2PdfKey,
        createdAt: new Date().toISOString(),
      });
    }

    return NextResponse.json({
      ok: true,
      recipe: { id, title, category, jurisdiction, sheetTemplate, r2PdfKey },
    });
  } catch {
    return NextResponse.json({ error: "Failed to save recipe" }, { status: 400 });
  }
}

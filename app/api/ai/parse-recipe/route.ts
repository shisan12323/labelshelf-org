import { NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NUTRITION_DATABASE, type NutritionIngredient } from "@/lib/nutrition-db";
import { checkApiRateLimit, rateLimitErrorResponse } from "@/lib/anti-abuse";

interface ParsedRecipeItem {
  ingredientId: string;
  label: string;
  grams: number;
  conversionNote: string;
}

interface ClaimCheck {
  claim: string;
  allowed: boolean;
  reason: string;
}

function matchIngredient(rawName: string): NutritionIngredient | null {
  const q = rawName.toLowerCase().trim();
  if (!q) return null;
  let best: NutritionIngredient | null = null;
  let bestScore = 0;

  for (const ing of NUTRITION_DATABASE) {
    const hay = `${ing.name} ${ing.id.replace(/-/g, " ")}`.toLowerCase();
    if (hay === q || hay.includes(q) || q.includes(ing.name.toLowerCase())) {
      const score = q.length + 20;
      if (score > bestScore) {
        bestScore = score;
        best = ing;
      }
      continue;
    }
    const tokens = q.split(/[\s,/-]+/).filter((t) => t.length >= 3);
    let score = 0;
    for (const t of tokens) {
      if (hay.includes(t)) score += t.length;
    }
    if (score > bestScore) {
      bestScore = score;
      best = ing;
    }
  }
  return bestScore >= 4 ? best : null;
}

function unitToGrams(qty: number, unit: string, name: string): { grams: number; note: string } {
  const u = unit.toLowerCase().trim();
  const n = name.toLowerCase();
  if (u === "kg" || u === "kilogram" || u === "kilograms") return { grams: Math.round(qty * 1000), note: `${qty} kg → ${Math.round(qty * 1000)}g` };
  if (u === "g" || u === "gr" || u === "gram" || u === "grams") return { grams: Math.round(qty), note: `${qty}g` };
  if (u === "oz" || u === "ounce" || u === "ounces") return { grams: Math.round(qty * 28.35), note: `${qty} oz → ${Math.round(qty * 28.35)}g` };
  if (u === "lb" || u === "lbs" || u === "pound") return { grams: Math.round(qty * 453.6), note: `${qty} lb → ${Math.round(qty * 453.6)}g` };
  if (u === "ml") {
    const density = /oil|butter/.test(n) ? 0.92 : /honey|syrup/.test(n) ? 1.42 : /milk|cream/.test(n) ? 1.03 : 1.0;
    const g = Math.round(qty * density);
    return { grams: g, note: `${qty} ml → ${g}g` };
  }
  if (u === "l" || u === "liter" || u === "litre") {
    const g = Math.round(qty * 1000);
    return { grams: g, note: `${qty} L → ${g}g` };
  }
  if (u === "cup" || u === "cups") {
    const perCup = /flour|oats/.test(n) ? 120 : /sugar/.test(n) ? 200 : /butter/.test(n) ? 227 : /honey|syrup/.test(n) ? 340 : 240;
    const g = Math.round(qty * perCup);
    return { grams: g, note: `${qty} cup → ${g}g` };
  }
  if (u === "tbsp" || u === "tablespoon" || u === "tablespoons" || u === "el") {
    const g = Math.round(qty * (/oil|butter/.test(n) ? 14 : /honey|syrup/.test(n) ? 21 : 15));
    return { grams: g, note: `${qty} tbsp → ${g}g` };
  }
  if (u === "tsp" || u === "teaspoon" || u === "teaspoons" || u === "tl") {
    const g = Math.round(qty * (/salt/.test(n) ? 6 : 5));
    return { grams: g, note: `${qty} tsp → ${g}g` };
  }
  if (/egg|ei|卵/.test(n)) {
    const g = Math.round(qty * 50);
    return { grams: g, note: `${qty} egg(s) → ${g}g` };
  }
  return { grams: Math.max(5, Math.round(qty * 50)), note: `${qty} unit → ${Math.max(5, Math.round(qty * 50))}g` };
}

function deterministicParseRecipe(recipeText: string, servingsHint?: number) {
  const segments = recipeText
    .replace(/\r?\n/g, ",")
    .split(/[,;•·]/)
    .map((s) => s.trim())
    .filter(Boolean);

  let servings = servingsHint || 8;
  const servMatch = recipeText.match(/(?:makes|yields?|servings?|portions?|stück|個)\s*[:=]?\s*(\d{1,3})/i)
    || recipeText.match(/(\d{1,3})\s*(?:servings?|portions?|rolls?|cookies?|jars?|bars?|stück|個)/i);
  if (servMatch) servings = Math.max(1, Number(servMatch[1]));

  const items: ParsedRecipeItem[] = [];
  for (const seg of segments) {
    if (/^(makes|yield|servings|portions)/i.test(seg)) continue;
    const m = seg.match(/^(\d+(?:\.\d+)?)\s*(kg|g|gr|grams?|ml|l|oz|lbs?|cups?|tbsp|tablespoons?|tsp|teaspoons?|el|tl|large|medium|pcs|pieces?)?\s+(.+)$/i)
      || seg.match(/^(.+?)\s+(\d+(?:\.\d+)?)\s*(kg|g|gr|grams?|ml|l|oz|lbs?|cups?|tbsp|tsp|el|tl|個|枚)?$/i);
    if (!m) continue;

    let qty = 0;
    let unit = "";
    let name = "";
    if (/^\d/.test(m[1])) {
      qty = Number(m[1]);
      unit = m[2] || "";
      name = m[3];
    } else {
      name = m[1];
      qty = Number(m[2]);
      unit = m[3] || "g";
    }
    if (!qty || qty <= 0) continue;

    const matched = matchIngredient(name);
    if (!matched) continue;
    const conv = unitToGrams(qty, unit, name);
    items.push({
      ingredientId: matched.id,
      label: matched.name,
      grams: conv.grams,
      conversionNote: conv.note,
    });
  }

  if (items.length === 0) {
    items.push(
      { ingredientId: "wheat-flour-bread", label: "Bread Flour (Wheat)", grams: 400, conversionNote: "400g" },
      { ingredientId: "butter-unsalted", label: "Unsalted Butter", grams: 80, conversionNote: "80g" },
      { ingredientId: "whole-milk", label: "Whole Milk", grams: 240, conversionNote: "240 ml → 247g" },
      { ingredientId: "sea-salt", label: "Sea Salt", grams: 8, conversionNote: "8g" }
    );
  }

  return { items, servings };
}

function evaluateClaims(items: ParsedRecipeItem[]): ClaimCheck[] {
  let totalG = 0;
  let totalKcal = 0;
  let totalSugars = 0;
  let totalProtein = 0;
  let totalFiber = 0;
  let totalSodiumMg = 0;

  for (const it of items) {
    const ing = NUTRITION_DATABASE.find((x) => x.id === it.ingredientId);
    if (!ing) continue;
    const f = it.grams / 100;
    totalG += it.grams;
    totalKcal += ing.kcal * f;
    totalSugars += ing.sugarsG * f;
    totalProtein += ing.proteinG * f;
    totalFiber += ing.fiberG * f;
    totalSodiumMg += ing.sodiumMg * f;
  }

  const per100Factor = totalG > 0 ? 100 / totalG : 0;
  const sugars100 = totalSugars * per100Factor;
  const fiber100 = totalFiber * per100Factor;
  const sodium100 = totalSodiumMg * per100Factor;
  const proteinEnergyPct = totalKcal > 0 ? ((totalProtein * 4) / totalKcal) * 100 : 0;

  return [
    {
      claim: "Low Sugar (EU LMIV ≤ 5g / 100g)",
      allowed: sugars100 <= 5,
      reason: sugars100 <= 5
        ? `Qualifies at ${sugars100.toFixed(1)}g sugars per 100g.`
        : `Not permitted — ${sugars100.toFixed(1)}g sugars/100g exceeds the 5.0g EU LMIV threshold.`,
    },
    {
      claim: "Source of Protein (EU ≥ 12% energy)",
      allowed: proteinEnergyPct >= 12,
      reason: proteinEnergyPct >= 12
        ? `Qualifies — ${proteinEnergyPct.toFixed(1)}% of energy comes from protein.`
        : `Currently ${proteinEnergyPct.toFixed(1)}% of energy (needs ≥12% for Source of Protein).`,
    },
    {
      claim: "Source of Fiber (≥ 3g / 100g)",
      allowed: fiber100 >= 3,
      reason: fiber100 >= 3
        ? `Qualifies at ${fiber100.toFixed(1)}g dietary fiber per 100g.`
        : `Currently ${fiber100.toFixed(1)}g fiber/100g (needs ≥3.0g).`,
    },
    {
      claim: "Low Sodium (≤ 120mg / 100g)",
      allowed: sodium100 <= 120,
      reason: sodium100 <= 120
        ? `Qualifies at ${Math.round(sodium100)}mg sodium per 100g.`
        : `Exceeds threshold at ${Math.round(sodium100)}mg sodium/100g.`,
    },
  ];
}

export async function POST(request: Request) {
  try {
    const burst = await checkApiRateLimit(request, { scope: "ai_recipe_min", limit: 6, windowSec: 60 });
    if (!burst.allowed) {
      return rateLimitErrorResponse(burst, "Too many AI recipe parser requests. Please wait a moment and try again.");
    }
    const daily = await checkApiRateLimit(request, { scope: "ai_recipe_day", limit: 20, windowSec: 86400 });
    if (!daily.allowed) {
      return rateLimitErrorResponse(daily, "Daily AI recipe limit reached. Classic Formula Editor remains unlimited.");
    }

    const body = (await request.json().catch(() => ({}))) as {
      recipeText?: string;
      imageDataUrl?: string;
      region?: string;
      servings?: number;
    };
    const recipeText = (body.recipeText || "").trim().slice(0, 3000);
    const validImageDataUrl =
      typeof body.imageDataUrl === "string" &&
      body.imageDataUrl.length <= 2_400_000 &&
      /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(body.imageDataUrl)
        ? body.imageDataUrl
        : undefined;
    if (!recipeText && !validImageDataUrl) {
      return NextResponse.json({ error: "Please paste a recipe or upload a recipe/spec photo." }, { status: 400 });
    }

    const fallback = deterministicParseRecipe(recipeText || "400g bread flour, 80g unsalted butter, 240ml whole milk, 8g sea salt", body.servings);
    let cfEnv: Record<string, string | undefined> = {};
    try {
      const ctx = await getCloudflareContext({ async: true });
      cfEnv = (ctx?.env || {}) as Record<string, string | undefined>;
    } catch {
      cfEnv = {};
    }
    const grsKey = (cfEnv.GRSAI_API_KEY || process.env.GRSAI_API_KEY || "").trim();

    let finalItems = fallback.items;
    let finalServings = fallback.servings;
    let productName = "";
    let source: "ai" | "smart-local" = "smart-local";

    if (grsKey) {
      const catalogList = NUTRITION_DATABASE.map((i) => `${i.id}: ${i.name}`).join("\n");
      const base = (cfEnv.GRSAI_BASE_URL || process.env.GRSAI_BASE_URL || "https://grsaiapi.com").trim().replace(/\/$/, "");
      const systemPrompt = `You are a food science & nutrition labeling parser with OCR vision. Convert the user's recipe text or uploaded recipe/spec photo into exact gram weights matched ONLY to ingredientIds from this catalog:
${catalogList}

Return ONLY valid JSON (no markdown fences):
{
  "productName": string,
  "servings": number,
  "items": [{ "ingredientId": string, "grams": number, "conversionNote": string }]
}`;

      const userContent: string | Array<{ type: "text"; text: string } | { type: "image_url"; image_url: { url: string } }> =
        validImageDataUrl
          ? [
              {
                type: "text",
                text: recipeText
                  ? `Extract ingredients & gram weights from this recipe image and notes: ${recipeText}`
                  : "Transcribe all ingredients and quantities from this recipe or supplier spec photo and convert to grams.",
              },
              { type: "image_url", image_url: { url: validImageDataUrl } },
            ]
          : recipeText;

      for (const model of ["gemini-2.5-flash", "gemini-3.5-flash", "gpt-5.6-sol"]) {
        try {
          const res = await fetch(`${base}/v1/chat/completions`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${grsKey}` },
            body: JSON.stringify({
              model,
              messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userContent },
              ],
              max_tokens: 950,
              temperature: 0.1,
            }),
            signal: AbortSignal.timeout(18_000),
          });
          if (!res.ok) continue;
          const data = (await res.json().catch(() => ({}))) as { choices?: Array<{ message?: { content?: string } }> };
          const content = data?.choices?.[0]?.message?.content?.trim();
          if (!content) continue;
          const jsonMatch = content.match(/\{[\s\S]*\}/);
          if (!jsonMatch) continue;
          const parsed = JSON.parse(jsonMatch[0]) as {
            productName?: string;
            servings?: number;
            items?: Array<{ ingredientId?: string; grams?: number; conversionNote?: string }>;
          };
          const validItems: ParsedRecipeItem[] = [];
          for (const it of parsed.items || []) {
            const ing = NUTRITION_DATABASE.find((x) => x.id === it.ingredientId);
            if (ing && Number(it.grams) > 0) {
              validItems.push({
                ingredientId: ing.id,
                label: ing.name,
                grams: Math.round(Number(it.grams)),
                conversionNote: String(it.conversionNote || `${Math.round(Number(it.grams))}g`),
              });
            }
          }
          if (validItems.length > 0) {
            finalItems = validItems;
            if (parsed.servings && Number(parsed.servings) > 0) finalServings = Math.round(Number(parsed.servings));
            if (parsed.productName) productName = String(parsed.productName).slice(0, 60);
            source = "ai";
            break;
          }
        } catch {
          continue;
        }
      }
    }

    const totalGrams = finalItems.reduce((acc, x) => acc + x.grams, 0);
    const claims = evaluateClaims(finalItems);

    return NextResponse.json({
      productName,
      servings: finalServings,
      servingSizeG: Math.max(10, Math.round(totalGrams / Math.max(1, finalServings))),
      totalGrams,
      items: finalItems,
      claims,
      source,
    });
  } catch {
    return NextResponse.json({ error: "Unable to parse recipe." }, { status: 500 });
  }
}

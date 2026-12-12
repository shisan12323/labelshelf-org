import { NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { checkApiRateLimit, rateLimitErrorResponse } from "@/lib/anti-abuse";

async function readEnv(): Promise<Record<string, string | undefined>> {
  try {
    const ctx = await getCloudflareContext({ async: true });
    return (ctx?.env || {}) as Record<string, string | undefined>;
  } catch {
    return {};
  }
}

const SLUG_SCHEMAS: Record<string, string> = {
  "eu-gpsr-product-safety-label-maker":
    '{"gProduct": string, "gBatch": string, "gMfg": string, "gEurp": string, "gLang": "en"|"de"|"fr"|"es"|"it"|"pl"}',
  "osha-ghs-secondary-container-label":
    '{"oChem": string, "oCas": string, "oSignal": "DANGER"|"WARNING", "oFlammable": boolean, "oIrritant": boolean, "oCorrosive": boolean, "oHazard": string}',
  "france-epr-triman-packaging-label":
    '{"tBrand": string, "tIdu": string, "tStream": "emballage"|"textile"|"papier"}',
  "eu-ce-ukca-compliance-product-label":
    '{"cModel": string, "cMfg": string, "cShowCe": boolean, "cShowUkca": boolean, "cShowWeee": boolean}',
  "italy-conai-environmental-packaging-label":
    '{"conaiBrand": string, "conaiSelected": array of codes from ["PAP20","PAP21","PAP22","PET1","HDPE2","LDPE4","PP5","GL70","ALU41","FE40"]}',
  "eu-ppwr-dpp-digital-product-passport-label":
    '{"dppCategory": "battery"|"textile"|"electronics"|"packaging", "dppProduct": string, "dppGtin": string, "dppSerial": string, "dppRecycled": string}',
  "amazon-fba-fnsku-product-label-sheet":
    '{"fbaCode": string (FNSKU like X00...), "fbaTitle": string, "fbaCondition": "New"|"Used - Like New"|"Refurbished", "fbaExpiry": string}',
  "australia-fsanz-nutrition-panel-maker":
    '{"auProduct": string, "auServings": string, "auServSize": string, "auEnergyKj": string, "auProtein": string, "auFat": string, "auSatFat": string, "auCarb": string, "auSugars": string, "auSodiumMg": string, "auOriginPct": string, "auIngredients": string}',
  "pet-food-guaranteed-analysis-label":
    '{"petProduct": string, "petSpecies": "Dog"|"Cat", "petProtein": string, "petFat": string, "petFiber": string, "petMoisture": string, "petKcalKg": string, "petKcalUnit": string, "petIngredients": string}',
  "dietary-supplement-facts-maker":
    '{"supProduct": string, "supServSize": string, "supServCount": string, "supRow1Name": string, "supRow1Amt": string, "supRow1Dv": string, "supRow2Name": string, "supRow2Amt": string, "supRow2Dv": string, "supRow3Name": string, "supRow3Amt": string, "supRow3Dv": string, "supOther": string}',
  "canada-fop-nutrition-symbol-generator":
    '{"caProduct": string, "caSatFat": boolean, "caSugars": boolean, "caSodium": boolean}',
};

function deterministicFallback(slug: string, prompt: string): Record<string, unknown> {
  const clean = prompt.trim();
  const firstLine = clean.split(/\r?\n/)[0]?.slice(0, 56) || "Compliance Product";
  const lower = clean.toLowerCase();

  if (slug === "amazon-fba-fnsku-product-label-sheet") {
    const code = clean.match(/\b(X00[A-Z0-9]{7}|B0[A-Z0-9]{8})\b/i)?.[1]?.toUpperCase() || "X003K8N9P2";
    const exp = clean.match(/20\d{2}-\d{2}-\d{2}/)?.[0];
    return { fbaCode: code, fbaTitle: firstLine, fbaCondition: "New", fbaExpiry: exp ? `EXP: ${exp}` : "EXP: 2027-12-31" };
  }
  if (slug === "osha-ghs-secondary-container-label") {
    const cas = clean.match(/CAS[:\s]*\d{2,7}-\d{2}-\d/i)?.[0] || "CAS 67-63-0 · Workplace Container";
    return {
      oChem: firstLine.toUpperCase().slice(0, 44),
      oCas: cas,
      oSignal: /danger|flammable|corrosive|acid|bleach|acetone/i.test(lower) ? "DANGER" : "WARNING",
      oFlammable: /flammable|alcohol|acetone|solvent|ethanol|ipa/i.test(lower),
      oIrritant: true,
      oCorrosive: /corrosive|acid|bleach|caustic|hydroxide/i.test(lower),
      oHazard: clean.slice(0, 140),
    };
  }
  if (slug === "eu-gpsr-product-safety-label-maker") {
    return { gProduct: firstLine, gBatch: `BATCH: EU-${new Date().toISOString().slice(2, 7).replace("-", "")}-01` };
  }
  if (slug === "canada-fop-nutrition-symbol-generator") {
    return {
      caProduct: firstLine,
      caSatFat: /butter|cheese|cream|chocolate|saturated|fat/i.test(lower),
      caSugars: /sugar|caramel|honey|syrup|chocolate|candy|cookie/i.test(lower),
      caSodium: /salt|sodium|soy sauce|chips|pretzel|jerky|soup/i.test(lower),
    };
  }
  if (slug === "pet-food-guaranteed-analysis-label") {
    return {
      petProduct: firstLine,
      petSpecies: /cat|feline|kitten/i.test(lower) ? "Cat" : "Dog",
      petIngredients: clean.slice(0, 180),
    };
  }
  if (slug === "dietary-supplement-facts-maker") {
    return { supProduct: firstLine, supOther: clean.slice(0, 140) };
  }
  if (slug === "australia-fsanz-nutrition-panel-maker") {
    return { auProduct: firstLine, auIngredients: clean.slice(0, 180) };
  }
  return { gProduct: firstLine, tBrand: firstLine, cModel: firstLine, dppProduct: firstLine, conaiBrand: firstLine.toUpperCase() };
}

export async function POST(request: Request) {
  try {
    const burst = await checkApiRateLimit(request, { scope: "ai_comp_min", limit: 6, windowSec: 60 });
    if (!burst.allowed) {
      return rateLimitErrorResponse(burst, "Too many AI fill requests. Please wait a moment and try again.");
    }
    const daily = await checkApiRateLimit(request, { scope: "ai_comp_day", limit: 25, windowSec: 86400 });
    if (!daily.allowed) {
      return rateLimitErrorResponse(daily, "Daily AI fill limit reached. Direct Label Editor remains unlimited.");
    }

    const body = (await request.json().catch(() => ({}))) as {
      slug?: string;
      prompt?: string;
      imageDataUrl?: string;
    };
    const slug = (body.slug || "").trim();
    const prompt = (body.prompt || "").trim().slice(0, 3500);
    const validImageDataUrl =
      typeof body.imageDataUrl === "string" &&
      body.imageDataUrl.length <= 2_400_000 &&
      /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(body.imageDataUrl)
        ? body.imageDataUrl
        : undefined;

    if (!slug || !SLUG_SCHEMAS[slug]) {
      return NextResponse.json({ error: "Unsupported compliance template slug." }, { status: 400 });
    }
    if (!prompt && !validImageDataUrl) {
      return NextResponse.json({ error: "Paste a product description/SDS or upload a spec photo." }, { status: 400 });
    }

    const fallback = deterministicFallback(slug, prompt || "Uploaded product spec sheet");
    const env = await readEnv();
    const grsKey = (env.GRSAI_API_KEY || process.env.GRSAI_API_KEY || "").trim();
    if (!grsKey) {
      return NextResponse.json({ fields: fallback, source: "smart-local" });
    }

    const base = (env.GRSAI_BASE_URL || process.env.GRSAI_BASE_URL || "https://grsaiapi.com").trim().replace(/\/$/, "");
    const systemPrompt = `You are a regulatory packaging compliance specialist. Extract exact fields for template "${slug}" from the user's text or uploaded spec image and return ONLY valid JSON (no markdown fences) matching this exact schema:
${SLUG_SCHEMAS[slug]}
Keep strings concise, print-ready, and faithful to the input.`;

    const userContent: string | Array<{ type: "text"; text: string } | { type: "image_url"; image_url: { url: string } }> =
      validImageDataUrl
        ? [
            { type: "text", text: prompt || `Extract all compliance label fields for ${slug} from this image.` },
            { type: "image_url", image_url: { url: validImageDataUrl } },
          ]
        : prompt;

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
            max_tokens: 750,
            temperature: 0.1,
          }),
          signal: AbortSignal.timeout(18_000),
        });
        if (!res.ok) continue;
        const data = (await res.json().catch(() => ({}))) as { choices?: Array<{ message?: { content?: string } }> };
        const content = data?.choices?.[0]?.message?.content?.trim();
        if (!content) continue;
        const m = content.match(/\{[\s\S]*\}/);
        if (!m) continue;
        const parsed = JSON.parse(m[0]) as Record<string, unknown>;
        if (parsed && typeof parsed === "object" && Object.keys(parsed).length > 0) {
          return NextResponse.json({ fields: { ...fallback, ...parsed }, source: "ai" });
        }
      } catch {
        continue;
      }
    }

    return NextResponse.json({ fields: fallback, source: "smart-local" });
  } catch {
    return NextResponse.json({ error: "AI compliance fill failed." }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { getD1 } from "@/lib/d1";
import { NUTRITION_DATABASE, searchIngredients, type AllergenCode, type NutritionIngredient } from "@/lib/nutrition-db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").trim();
  const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit")) || 30));

  const db = await getD1();
  if (db) {
    try {
      const sql = q
        ? "SELECT * FROM food_ingredients WHERE lower(name) LIKE ? OR lower(name_de) LIKE ? OR name_ja LIKE ? LIMIT ?"
        : "SELECT * FROM food_ingredients LIMIT ?";
      const like = `%${q.toLowerCase()}%`;
      const stmt = q ? db.prepare(sql).bind(like, like, `%${q}%`, limit) : db.prepare(sql).bind(limit);
      const { results } = await stmt.all<Record<string, unknown>>();
      if (results && results.length > 0) {
        const mapped: NutritionIngredient[] = results.map((r) => ({
          id: String(r.id),
          name: String(r.name),
          nameDe: String(r.name_de),
          nameJa: String(r.name_ja),
          category: (r.category as NutritionIngredient["category"]) || "grains",
          source: (r.source as NutritionIngredient["source"]) || "USDA FDC",
          sourceCode: String(r.source_code || ""),
          kcal: Number(r.kcal) || 0,
          kj: Number(r.kj) || 0,
          fatG: Number(r.fat_g) || 0,
          satFatG: Number(r.sat_fat_g) || 0,
          transFatG: Number(r.trans_fat_g) || 0,
          cholesterolMg: Number(r.cholesterol_mg) || 0,
          carbsG: Number(r.carbs_g) || 0,
          sugarsG: Number(r.sugars_g) || 0,
          addedSugarsG: Number(r.added_sugars_g) || 0,
          fiberG: Number(r.fiber_g) || 0,
          proteinG: Number(r.protein_g) || 0,
          sodiumMg: Number(r.sodium_mg) || 0,
          saltG: Number(r.salt_g) || 0,
          vitaminDMcg: 0,
          calciumMg: 0,
          ironMg: 0,
          potassiumMg: 0,
          allergens: JSON.parse(String(r.allergens_json || "[]")) as AllergenCode[],
        }));
        return NextResponse.json({
          source: "d1",
          total: mapped.length,
          ingredients: mapped,
        });
      }
    } catch {
      // Fallback gracefully to bundled USDA/BLS/MEXT database
    }
  }

  return NextResponse.json({
    source: "builtin",
    total: NUTRITION_DATABASE.length,
    ingredients: searchIngredients(q, limit),
  });
}

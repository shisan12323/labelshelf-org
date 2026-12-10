export type AllergenCode =
  | "milk"
  | "eggs"
  | "fish"
  | "crustacean_shellfish"
  | "tree_nuts"
  | "peanuts"
  | "wheat"
  | "gluten"
  | "soybeans"
  | "sesame"
  | "celery"
  | "mustard"
  | "lupin"
  | "molluscs"
  | "sulphites"
  | "buckwheat"
  | "walnut"
  | "almond"
  | "cashew"
  | "apple"
  | "orange"
  | "peach"
  | "gelatin"
  | "pork"
  | "beef"
  | "chicken";

export interface NutritionIngredient {
  id: string;
  name: string;
  nameDe: string;
  nameJa: string;
  category:
    | "grains"
    | "dairy"
    | "oils"
    | "sweeteners"
    | "nuts_seeds"
    | "fruits"
    | "proteins"
    | "spices"
    | "beverages"
    | "baking";
  source: "USDA FDC" | "BLS 4.0" | "MEXT";
  sourceCode: string;
  kcal: number;
  kj: number;
  fatG: number;
  satFatG: number;
  transFatG: number;
  cholesterolMg: number;
  carbsG: number;
  sugarsG: number;
  addedSugarsG: number;
  fiberG: number;
  proteinG: number;
  sodiumMg: number;
  saltG: number;
  vitaminDMcg: number;
  calciumMg: number;
  ironMg: number;
  potassiumMg: number;
  allergens: AllergenCode[];
}

export interface RecipeItem {
  ingredientId: string;
  customName?: string;
  grams: number;
  customNutrition?: Partial<NutritionIngredient>;
}

export interface ComputedNutrition {
  totalGrams: number;
  servingSizeG: number;
  servingsPerContainer: number;
  per100g: {
    kcal: number;
    kj: number;
    fatG: number;
    satFatG: number;
    transFatG: number;
    cholesterolMg: number;
    carbsG: number;
    sugarsG: number;
    addedSugarsG: number;
    fiberG: number;
    proteinG: number;
    sodiumMg: number;
    saltG: number;
    jpSaltG: number;
    vitaminDMcg: number;
    calciumMg: number;
    ironMg: number;
    potassiumMg: number;
  };
  perServing: {
    kcal: number;
    kj: number;
    fatG: number;
    satFatG: number;
    transFatG: number;
    cholesterolMg: number;
    carbsG: number;
    sugarsG: number;
    addedSugarsG: number;
    fiberG: number;
    proteinG: number;
    sodiumMg: number;
    saltG: number;
    jpSaltG: number;
    vitaminDMcg: number;
    calciumMg: number;
    ironMg: number;
    potassiumMg: number;
  };
  dvPercent: {
    fat: number;
    satFat: number;
    cholesterol: number;
    sodium: number;
    carbs: number;
    fiber: number;
    addedSugars: number;
    protein: number;
    vitaminD: number;
    calcium: number;
    iron: number;
    potassium: number;
  };
  sortedItems: Array<{
    name: string;
    nameDe: string;
    nameJa: string;
    grams: number;
    percent: number;
    allergens: AllergenCode[];
  }>;
  detectedAllergens: {
    usBig9: string[];
    eu14: string[];
    jpMandatory8: string[];
    jpRecommended20: string[];
  };
}

export const US_BIG9_MAP: Partial<Record<AllergenCode, string>> = {
  milk: "Milk",
  eggs: "Eggs",
  fish: "Fish",
  crustacean_shellfish: "Crustacean Shellfish",
  tree_nuts: "Tree Nuts",
  walnut: "Tree Nuts (Walnut)",
  almond: "Tree Nuts (Almond)",
  cashew: "Tree Nuts (Cashew)",
  peanuts: "Peanuts",
  wheat: "Wheat",
  soybeans: "Soy",
  sesame: "Sesame",
};

export const EU_14_MAP: Partial<Record<AllergenCode, string>> = {
  gluten: "GLUTEN",
  wheat: "WHEAT (GLUTEN)",
  crustacean_shellfish: "CRUSTACEANS",
  eggs: "EGGS",
  fish: "FISH",
  peanuts: "PEANUTS",
  soybeans: "SOYBEANS",
  milk: "MILK",
  tree_nuts: "NUTS",
  walnut: "WALNUTS",
  almond: "ALMONDS",
  cashew: "CASHEW NUTS",
  celery: "CELERY",
  mustard: "MUSTARD",
  sesame: "SESAME SEEDS",
  sulphites: "SULPHITES",
  lupin: "LUPIN",
  molluscs: "MOLLUSCS",
};

export const JP_MANDATORY_8: Partial<Record<AllergenCode, string>> = {
  wheat: "小麦",
  buckwheat: "そば",
  eggs: "卵",
  milk: "乳成分",
  peanuts: "落花生",
  crustacean_shellfish: "えび・かに",
  walnut: "くるみ",
};

export const JP_RECOMMENDED_20: Partial<Record<AllergenCode, string>> = {
  almond: "アーモンド",
  cashew: "カシューナッツ",
  soybeans: "大豆",
  sesame: "ごま",
  apple: "りんご",
  orange: "オレンジ",
  peach: "もも",
  gelatin: "ゼラチン",
  pork: "豚肉",
  beef: "牛肉",
  chicken: "鶏肉",
};

function ing(
  id: string,
  name: string,
  nameDe: string,
  nameJa: string,
  category: NutritionIngredient["category"],
  source: NutritionIngredient["source"],
  sourceCode: string,
  kcal: number,
  fatG: number,
  satFatG: number,
  carbsG: number,
  sugarsG: number,
  addedSugarsG: number,
  fiberG: number,
  proteinG: number,
  sodiumMg: number,
  allergens: AllergenCode[] = [],
  extras?: {
    transFatG?: number;
    cholesterolMg?: number;
    vitaminDMcg?: number;
    calciumMg?: number;
    ironMg?: number;
    potassiumMg?: number;
  }
): NutritionIngredient {
  const kj = Math.round(kcal * 4.184);
  const saltG = Number(((sodiumMg * 2.5) / 1000).toFixed(2));
  return {
    id,
    name,
    nameDe,
    nameJa,
    category,
    source,
    sourceCode,
    kcal,
    kj,
    fatG,
    satFatG,
    transFatG: extras?.transFatG ?? 0,
    cholesterolMg: extras?.cholesterolMg ?? 0,
    carbsG,
    sugarsG,
    addedSugarsG,
    fiberG,
    proteinG,
    sodiumMg,
    saltG,
    vitaminDMcg: extras?.vitaminDMcg ?? 0,
    calciumMg: extras?.calciumMg ?? 0,
    ironMg: extras?.ironMg ?? 0,
    potassiumMg: extras?.potassiumMg ?? 0,
    allergens,
  };
}

export const NUTRITION_DATABASE: NutritionIngredient[] = [
  // Grains & Flours (14)
  ing("wheat-flour-all-purpose", "Enriched Wheat Flour", "Weizenmehl Type 405", "薄力小麦粉", "grains", "USDA FDC", "169761", 364, 1.0, 0.2, 76.3, 0.3, 0, 2.7, 10.3, 2, ["wheat", "gluten"], { calciumMg: 15, ironMg: 4.6, potassiumMg: 107 }),
  ing("whole-wheat-flour", "Whole Grain Wheat Flour", "Weizenvollkornmehl", "全粒小麦粉", "grains", "BLS 4.0", "C211100", 340, 2.5, 0.4, 71.2, 0.4, 0, 10.7, 13.2, 2, ["wheat", "gluten"], { calciumMg: 34, ironMg: 3.6, potassiumMg: 363 }),
  ing("rye-flour-dark", "Dark Rye Flour", "Roggenmehl Type 1150", "ライ麦粉", "grains", "BLS 4.0", "C221400", 325, 2.2, 0.3, 68.7, 2.3, 0, 13.5, 10.9, 2, ["gluten"], { calciumMg: 37, ironMg: 4.9, potassiumMg: 510 }),
  ing("rolled-oats", "Whole Grain Rolled Oats", "Haferflocken Kernig", "オートミール", "grains", "USDA FDC", "173904", 379, 6.5, 1.1, 67.7, 1.0, 0, 10.1, 13.2, 6, ["gluten"], { calciumMg: 52, ironMg: 4.3, potassiumMg: 362 }),
  ing("almond-flour", "Blanched Almond Flour", "Mandelmehl", "アーモンドプードル", "grains", "USDA FDC", "170567", 579, 49.9, 3.8, 21.6, 4.4, 0, 12.5, 21.2, 1, ["tree_nuts", "almond"], { calciumMg: 269, ironMg: 3.7, potassiumMg: 733 }),
  ing("rice-flour-white", "White Rice Flour", "Reismehl", "米粉", "grains", "MEXT", "01095", 366, 1.4, 0.4, 80.1, 0.1, 0, 2.4, 6.0, 0, [], { calciumMg: 10, ironMg: 0.4, potassiumMg: 76 }),
  ing("buckwheat-flour", "Whole Groat Buckwheat Flour", "Buchweizenmehl", "そば粉", "grains", "MEXT", "01134", 361, 3.1, 0.7, 70.6, 2.6, 0, 10.0, 12.6, 11, ["buckwheat"], { calciumMg: 41, ironMg: 4.1, potassiumMg: 577 }),
  ing("cornmeal-yellow", "Yellow Cornmeal", "Maisgrieß Polenta", "コーンミール", "grains", "USDA FDC", "169698", 362, 3.6, 0.5, 76.9, 0.6, 0, 7.3, 8.1, 35, [], { ironMg: 3.5, potassiumMg: 287 }),
  ing("spelt-flour", "Whole Spelt Flour", "Dinkelmehl Type 630", "スペルト小麦粉", "grains", "BLS 4.0", "C218200", 338, 2.4, 0.4, 70.2, 6.8, 0, 10.7, 14.6, 8, ["wheat", "gluten"], { calciumMg: 27, ironMg: 4.4, potassiumMg: 388 }),
  ing("barley-malt", "Malted Barley", "Gerstenmalz", "大麦麦芽", "grains", "BLS 4.0", "C231100", 361, 1.8, 0.4, 78.3, 0.8, 0, 7.1, 10.3, 11, ["gluten"], { calciumMg: 37, ironMg: 4.7, potassiumMg: 224 }),
  ing("tapioca-starch", "Tapioca Starch", "Tapiokastärke", "タピオカでん粉", "grains", "USDA FDC", "169717", 358, 0.0, 0.0, 88.7, 3.4, 0, 0.9, 0.2, 1, [], { calciumMg: 20, ironMg: 1.6, potassiumMg: 11 }),
  ing("sourdough-starter", "Active Wheat Sourdough Starter", "Weizensauerteig", "天然酵母種", "grains", "BLS 4.0", "C219000", 174, 0.5, 0.1, 36.2, 0.4, 0, 1.4, 5.1, 2, ["wheat", "gluten"]),
  ing("panko-breadcrumbs", "Japanese Panko Breadcrumbs", "Panko Paniermehl", "パン粉", "grains", "MEXT", "01031", 373, 4.9, 1.1, 69.0, 4.6, 2.0, 4.4, 13.3, 520, ["wheat", "gluten"]),
  ing("lupin-flour", "Sweet Lupin Flour", "Süßlupinenmehl", "ルピナス粉", "grains", "BLS 4.0", "H751000", 324, 9.7, 1.2, 14.2, 3.8, 0, 28.0, 39.8, 15, ["lupin"], { calciumMg: 176, ironMg: 4.4, potassiumMg: 1013 }),

  // Dairy & Eggs (10)
  ing("butter-unsalted", "Unsalted Sweet Cream Butter", "Süßrahmbutter", "無塩バター", "dairy", "USDA FDC", "173410", 717, 81.1, 51.4, 0.1, 0.1, 0, 0, 0.9, 11, ["milk"], { transFatG: 3.3, cholesterolMg: 215, calciumMg: 24, potassiumMg: 24 }),
  ing("whole-milk", "Whole Milk (3.5% Fat)", "Vollmilch 3,5% Fett", "普通牛乳", "dairy", "BLS 4.0", "M111100", 64, 3.5, 2.2, 4.8, 4.8, 0, 0, 3.3, 44, ["milk"], { cholesterolMg: 12, vitaminDMcg: 1.1, calciumMg: 120, potassiumMg: 150 }),
  ing("heavy-cream", "Heavy Whipping Cream", "Schlagsahne 30% Fett", "生クリーム", "dairy", "USDA FDC", "170859", 340, 36.1, 23.0, 2.8, 2.9, 0, 0, 2.8, 27, ["milk"], { cholesterolMg: 114, calciumMg: 66, potassiumMg: 95 }),
  ing("whole-egg", "Whole Chicken Egg", "Hühnerei Vollei", "鶏卵（全卵）", "dairy", "USDA FDC", "171287", 143, 9.5, 3.1, 0.7, 0.4, 0, 0, 12.6, 142, ["eggs"], { cholesterolMg: 372, vitaminDMcg: 2.0, calciumMg: 56, ironMg: 1.8, potassiumMg: 138 }),
  ing("egg-yolk", "Fresh Egg Yolk", "Eigelb", "卵黄", "dairy", "MEXT", "12009", 353, 31.2, 9.5, 0.1, 0.1, 0, 0, 16.5, 45, ["eggs"], { cholesterolMg: 1200, vitaminDMcg: 6.0, calciumMg: 150, ironMg: 6.0, potassiumMg: 120 }),
  ing("greek-yogurt", "Plain Whole Greek Yogurt", "Griechischer Joghurt", "ギリシャヨーグルト", "dairy", "USDA FDC", "171304", 97, 5.0, 2.4, 3.9, 3.6, 0, 0, 9.0, 35, ["milk"], { cholesterolMg: 13, calciumMg: 100, potassiumMg: 141 }),
  ing("cheddar-cheese", "Aged Cheddar Cheese", "Cheddar Käse", "チェダーチーズ", "dairy", "USDA FDC", "173414", 403, 33.1, 19.2, 1.3, 0.5, 0, 0, 24.9, 621, ["milk"], { cholesterolMg: 105, calciumMg: 721, ironMg: 0.7, potassiumMg: 98 }),
  ing("whey-protein-isolate", "Whey Protein Isolate", "Molkenprotein Isolat", "ホエイプロテイン", "dairy", "USDA FDC", "173177", 370, 1.0, 0.5, 2.5, 1.0, 0, 0, 88.0, 180, ["milk"], { cholesterolMg: 15, calciumMg: 450, potassiumMg: 500 }),
  ing("skimmed-milk-powder", "Nonfat Dry Milk Powder", "Magermilchpulver", "脱脂粉乳", "dairy", "BLS 4.0", "M117100", 358, 0.8, 0.5, 52.0, 52.0, 0, 0, 36.2, 535, ["milk"], { calciumMg: 1257, potassiumMg: 1794 }),
  ing("ghee-clarified", "Clarified Butter (Ghee)", "Butterschmalz Ghee", "ギー", "dairy", "USDA FDC", "173410", 876, 99.5, 61.9, 0.0, 0.0, 0, 0, 0.3, 2, ["milk"], { cholesterolMg: 256 }),

  // Oils & Fats (9)
  ing("extra-virgin-olive-oil", "Extra Virgin Olive Oil", "Natives Olivenöl Extra", "エキストラバージンオリーブオイル", "oils", "BLS 4.0", "Q150000", 884, 100.0, 13.8, 0, 0, 0, 0, 0, 2, []),
  ing("sunflower-oil", "High-Oleic Sunflower Oil", "Sonnenblumenöl", "ひまわり油", "oils", "USDA FDC", "171412", 884, 100.0, 10.3, 0, 0, 0, 0, 0, 0, []),
  ing("coconut-oil", "Virgin Coconut Oil", "Kokosöl Nativ", "ココナッツオイル", "oils", "USDA FDC", "171412", 862, 100.0, 82.5, 0, 0, 0, 0, 0, 0, []),
  ing("cocoa-butter", "Pure Cocoa Butter", "Kakaobutter", "ココアバター", "oils", "USDA FDC", "171029", 884, 100.0, 59.7, 0, 0, 0, 0, 0, 0, []),
  ing("sesame-oil", "Toasted Sesame Oil", "Geröstetes Sesamöl", "ごま油", "oils", "MEXT", "14006", 884, 100.0, 14.2, 0, 0, 0, 0, 0, 0, ["sesame"]),
  ing("canola-oil", "Cold-Pressed Canola Oil", "Rapsöl", "菜種油", "oils", "BLS 4.0", "Q140000", 884, 100.0, 7.4, 0, 0, 0, 0, 0, 0, []),
  ing("avocado-oil", "Cold-Pressed Avocado Oil", "Avocadoöl", "アボカドオイル", "oils", "USDA FDC", "173573", 884, 100.0, 11.6, 0, 0, 0, 0, 0, 0, []),
  ing("shea-butter-food", "Refined Shea Butter", "Sheabutter", "シアバター", "oils", "USDA FDC", "171413", 884, 100.0, 46.6, 0, 0, 0, 0, 0, 0, []),
  ing("mct-oil", "Medium-Chain Triglyceride Oil", "MCT-Öl", "MCTオイル", "oils", "USDA FDC", "171412", 830, 93.0, 93.0, 0, 0, 0, 0, 0, 0, []),

  // Sweeteners (9)
  ing("cane-sugar", "Organic Cane Sugar", "Rohrzucker", "きび砂糖", "sweeteners", "USDA FDC", "169655", 387, 0, 0, 100.0, 99.8, 99.8, 0, 0, 1, []),
  ing("brown-sugar", "Dark Brown Sugar", "Brauner Zucker", "黒砂糖", "sweeteners", "USDA FDC", "168833", 380, 0, 0, 98.1, 97.0, 97.0, 0, 0.1, 28, [], { calciumMg: 83, ironMg: 0.7, potassiumMg: 133 }),
  ing("raw-honey", "Raw Wildflower Honey", "Blütenhonig", "純粋はちみつ", "sweeteners", "BLS 4.0", "S111000", 304, 0, 0, 82.4, 82.1, 82.1, 0.2, 0.3, 4, [], { calciumMg: 6, ironMg: 0.4, potassiumMg: 52 }),
  ing("maple-syrup", "Pure Grade A Maple Syrup", "Ahornsirup", "メープルシロップ", "sweeteners", "USDA FDC", "169661", 260, 0.1, 0, 67.0, 60.5, 60.5, 0, 0, 12, [], { calciumMg: 102, potassiumMg: 212 }),
  ing("agave-nectar", "Organic Blue Agave Syrup", "Agavendicksaft", "アガベシロップ", "sweeteners", "USDA FDC", "168832", 310, 0.5, 0, 76.4, 68.0, 68.0, 0.2, 0.1, 4, []),
  ing("molasses", "Blackstrap Molasses", "Zuckerrohrmelasse", "糖蜜", "sweeteners", "USDA FDC", "168820", 290, 0.1, 0, 74.7, 74.7, 74.7, 0, 0, 37, [], { calciumMg: 205, ironMg: 4.7, potassiumMg: 1464 }),
  ing("erythritol", "Zero-Calorie Erythritol", "Erythrit", "エリスリトール", "sweeteners", "USDA FDC", "169656", 20, 0, 0, 100.0, 0, 0, 0, 0, 0, []),
  ing("coconut-sugar", "Organic Coconut Blossom Sugar", "Kokosblütenzucker", "ココナッツシュガー", "sweeteners", "USDA FDC", "169655", 375, 0, 0, 93.8, 75.0, 75.0, 0, 1.0, 50, [], { potassiumMg: 1030 }),
  ing("glucose-syrup", "Confectioner's Glucose Syrup", "Glukosesirup", "水あめ", "sweeteners", "BLS 4.0", "S113000", 316, 0, 0, 79.0, 38.0, 38.0, 0, 0, 40, []),

  // Nuts, Seeds & Chocolate (12)
  ing("roasted-peanuts", "Dry Roasted Peanuts", "Geröstete Erdnüsse", "煎り落花生", "nuts_seeds", "USDA FDC", "172430", 587, 49.7, 7.7, 21.3, 4.9, 0, 8.4, 24.4, 6, ["peanuts"], { calciumMg: 58, ironMg: 1.6, potassiumMg: 634 }),
  ing("raw-almonds", "Whole Raw Almonds", "Mandeln ganz", "アーモンド", "nuts_seeds", "USDA FDC", "170567", 579, 49.9, 3.8, 21.6, 4.4, 0, 12.5, 21.2, 1, ["tree_nuts", "almond"], { calciumMg: 269, ironMg: 3.7, potassiumMg: 733 }),
  ing("walnuts", "English Walnuts", "Walnusskerne", "くるみ", "nuts_seeds", "USDA FDC", "170187", 654, 65.2, 6.1, 13.7, 2.6, 0, 6.7, 15.2, 2, ["tree_nuts", "walnut"], { calciumMg: 98, ironMg: 2.9, potassiumMg: 441 }),
  ing("cashews", "Raw Cashew Nuts", "Cashewkerne", "カシューナッツ", "nuts_seeds", "USDA FDC", "170162", 553, 43.9, 7.8, 30.2, 5.9, 0, 3.3, 18.2, 12, ["tree_nuts", "cashew"], { calciumMg: 37, ironMg: 6.7, potassiumMg: 660 }),
  ing("hazelnuts", "Roasted Hazelnuts", "Haselnusskerne", "ヘーゼルナッツ", "nuts_seeds", "BLS 4.0", "H813000", 628, 60.8, 4.5, 16.7, 4.3, 0, 9.7, 15.0, 0, ["tree_nuts"], { calciumMg: 114, ironMg: 4.7, potassiumMg: 680 }),
  ing("sesame-seeds", "Whole White Sesame Seeds", "Sesamsamen", "白ごま", "nuts_seeds", "MEXT", "05019", 573, 49.7, 7.0, 23.4, 0.3, 0, 11.8, 17.7, 11, ["sesame"], { calciumMg: 975, ironMg: 14.6, potassiumMg: 468 }),
  ing("chia-seeds", "Black Chia Seeds", "Chiasamen", "チアシード", "nuts_seeds", "USDA FDC", "170554", 486, 30.7, 3.3, 42.1, 0, 0, 34.4, 16.5, 16, [], { calciumMg: 631, ironMg: 7.7, potassiumMg: 407 }),
  ing("pumpkin-seeds", "Hulled Pumpkin Seeds", "Kürbiskerne", "かぼちゃの種", "nuts_seeds", "BLS 4.0", "H824000", 559, 49.1, 8.7, 10.7, 1.4, 0, 6.0, 30.2, 7, [], { calciumMg: 46, ironMg: 8.8, potassiumMg: 809 }),
  ing("cocoa-mass", "100% Unsweetened Cocoa Mass", "Kakaomasse", "カカオマス", "nuts_seeds", "USDA FDC", "170273", 598, 53.0, 32.4, 28.8, 0.9, 0, 16.6, 12.9, 14, [], { calciumMg: 96, ironMg: 17.4, potassiumMg: 830 }),
  ing("cocoa-powder", "Unsweetened Dutch Cocoa Powder", "Kakaopulver stark entölt", "純ココアパウダー", "nuts_seeds", "USDA FDC", "169593", 228, 13.7, 8.1, 57.9, 1.8, 0, 33.2, 19.6, 21, [], { calciumMg: 128, ironMg: 13.9, potassiumMg: 1524 }),
  ing("sunflower-seeds", "Roasted Sunflower Seeds", "Sonnenblumenkerne", "ひまわりの種", "nuts_seeds", "USDA FDC", "170562", 584, 51.5, 4.5, 20.0, 2.6, 0, 8.6, 20.8, 9, [], { calciumMg: 78, ironMg: 5.3, potassiumMg: 645 }),
  ing("soy-lecithin", "Non-GMO Soy Lecithin", "Sojalecithin", "大豆レシチン", "nuts_seeds", "USDA FDC", "171411", 763, 100.0, 15.0, 0, 0, 0, 0, 0, 0, ["soybeans"]),

  // Fruits & Vegetables (11)
  ing("strawberries", "Fresh Strawberries", "Erdbeeren frisch", "いちご", "fruits", "USDA FDC", "167762", 32, 0.3, 0, 7.7, 4.9, 0, 2.0, 0.7, 1, [], { calciumMg: 16, ironMg: 0.4, potassiumMg: 153 }),
  ing("raspberries", "Whole Red Raspberries", "Himbeeren", "ラズベリー", "fruits", "BLS 4.0", "F404100", 52, 0.7, 0, 11.9, 4.4, 0, 6.5, 1.2, 1, [], { calciumMg: 25, ironMg: 0.7, potassiumMg: 151 }),
  ing("blueberries", "Wild Blueberries", "Heidelbeeren", "ブルーベリー", "fruits", "USDA FDC", "171711", 57, 0.3, 0, 14.5, 10.0, 0, 2.4, 0.7, 1, [], { potassiumMg: 77 }),
  ing("apples-fresh", "Orchard Apples", "Äpfel frisch", "りんご", "fruits", "BLS 4.0", "F110100", 52, 0.2, 0, 13.8, 10.4, 0, 2.4, 0.3, 1, ["apple"], { potassiumMg: 107 }),
  ing("lemon-juice", "Fresh Squeezed Lemon Juice", "Zitronensaft", "レモン果汁", "fruits", "USDA FDC", "167747", 22, 0.2, 0, 6.9, 2.5, 0, 0.3, 0.4, 1, [], { potassiumMg: 103 }),
  ing("orange-peel", "Candied Orange Peel", "Orangenschale", "オレンジピール", "fruits", "USDA FDC", "169103", 97, 0.2, 0, 25.0, 12.0, 0, 10.6, 1.5, 3, ["orange"], { calciumMg: 161, potassiumMg: 212 }),
  ing("dried-apricots", "Sun-Dried Apricots (Sulphured)", "Getrocknete Aprikosen", "干しあんず", "fruits", "USDA FDC", "173941", 241, 0.5, 0, 62.6, 53.4, 0, 7.3, 3.4, 10, ["sulphites"], { calciumMg: 55, ironMg: 2.7, potassiumMg: 1162 }),
  ing("tomato-paste", "Double-Concentrated Tomato Paste", "Tomatenmark", "トマトペースト", "fruits", "USDA FDC", "170460", 82, 0.5, 0.1, 18.9, 12.2, 0, 4.1, 4.3, 59, [], { calciumMg: 36, ironMg: 3.0, potassiumMg: 1014 }),
  ing("celery-powder", "Dried Celery Stalk", "Sellerie getrocknet", "セロリパウダー", "fruits", "BLS 4.0", "G220000", 319, 2.0, 0.5, 59.0, 14.0, 0, 18.0, 12.0, 800, ["celery"]),
  ing("pectin-fruit", "Citrus Fruit Pectin", "Apfelpektin", "ペクチン", "fruits", "USDA FDC", "169650", 325, 0.3, 0, 90.4, 0, 0, 8.6, 0.3, 200, ["apple"]),
  ing("peaches-fresh", "Ripe Yellow Peaches", "Pfirsiche", "もも", "fruits", "MEXT", "07137", 39, 0.3, 0, 9.5, 8.4, 0, 1.5, 0.9, 0, ["peach"], { potassiumMg: 190 }),

  // Proteins, Soy, Seafood & Meat (10)
  ing("soy-sauce", "Naturally Brewed Soy Sauce", "Sojasauce", "こいくちしょうゆ", "proteins", "MEXT", "17007", 71, 0.0, 0, 10.1, 1.7, 0, 0.8, 7.7, 5700, ["soybeans", "wheat", "gluten"], { potassiumMg: 390 }),
  ing("tofu-firm", "Organic Firm Tofu", "Tofu natur", "木綿豆腐", "proteins", "MEXT", "04032", 73, 4.9, 0.7, 1.5, 0.3, 0, 0.4, 7.0, 13, ["soybeans"], { calciumMg: 93, ironMg: 1.5, potassiumMg: 140 }),
  ing("salmon-atlantic", "Wild Atlantic Salmon", "Lachsfilet", "紅鮭", "proteins", "USDA FDC", "175167", 208, 13.4, 3.1, 0, 0, 0, 0, 20.4, 59, ["fish"], { cholesterolMg: 55, vitaminDMcg: 11.1, potassiumMg: 363 }),
  ing("shrimp-cooked", "Cooked White Shrimp", "Garnelen gekocht", "むきえび", "proteins", "USDA FDC", "175180", 99, 0.3, 0.1, 0.2, 0, 0, 0, 24.0, 111, ["crustacean_shellfish"], { cholesterolMg: 189, calciumMg: 70, potassiumMg: 259 }),
  ing("oyster-extract", "Oyster Sauce Extract", "Austernsauce", "オイスターソース", "proteins", "MEXT", "17068", 107, 0.1, 0, 22.8, 14.0, 8.0, 0.3, 3.6, 4700, ["molluscs", "wheat", "soybeans"]),
  ing("chicken-meal-pet", "Dehydrated Chicken Protein", "Hühnerfleischmehl", "チキンミール", "proteins", "USDA FDC", "171477", 365, 12.5, 3.5, 0, 0, 0, 0, 62.0, 420, ["chicken"], { calciumMg: 1800, ironMg: 8.0 }),
  ing("beef-lean", "Grass-Fed Lean Beef", "Rindfleisch mager", "牛もも肉", "proteins", "USDA FDC", "174036", 182, 8.2, 3.2, 0, 0, 0, 0, 26.1, 65, ["beef"], { cholesterolMg: 72, ironMg: 2.6, potassiumMg: 350 }),
  ing("pork-loin", "Lean Pork Loin", "Schweinelende", "豚ロース肉", "proteins", "BLS 4.0", "U311000", 143, 3.5, 1.2, 0, 0, 0, 0, 26.2, 52, ["pork"], { cholesterolMg: 68, potassiumMg: 423 }),
  ing("bovine-gelatin", "Hydrolyzed Collagen / Gelatin", "Speisegelatine", "ゼラチン", "proteins", "USDA FDC", "169599", 335, 0.1, 0, 0, 0, 0, 0, 85.6, 196, ["gelatin", "beef"]),
  ing("pea-protein", "Yellow Pea Protein Isolate", "Erbsenprotein Isolat", "えんどう豆プロテイン", "proteins", "USDA FDC", "172421", 375, 5.0, 1.0, 4.0, 0, 0, 3.0, 80.0, 950, [], { ironMg: 18.0 }),

  // Spices, Condiments, Beverages & Baking (12)
  ing("sea-salt", "Fine Sea Salt", "Meersalz", "食塩", "spices", "USDA FDC", "173468", 0, 0, 0, 0, 0, 0, 0, 0, 38758, []),
  ing("mustard-seed", "Yellow Mustard Seed", "Senfsaat gelb", "マスタードシード", "spices", "BLS 4.0", "R150000", 508, 36.2, 2.0, 28.1, 6.8, 0, 12.2, 26.1, 13, ["mustard"], { calciumMg: 266, ironMg: 9.2, potassiumMg: 738 }),
  ing("smoked-paprika", "Spanish Smoked Paprika", "Paprikapulver geräuchert", "パプリカパウダー", "spices", "USDA FDC", "171329", 282, 12.9, 2.1, 53.9, 10.3, 0, 34.9, 14.1, 68, [], { ironMg: 21.1, potassiumMg: 2280 }),
  ing("garlic-powder", "Granulated Garlic Powder", "Knoblauchpulver", "ガーリックパウダー", "spices", "USDA FDC", "171325", 331, 0.7, 0.2, 72.7, 2.4, 0, 9.0, 16.6, 60, [], { calciumMg: 79, ironMg: 5.7, potassiumMg: 1193 }),
  ing("black-pepper", "Tellicherry Black Pepper", "Schwarzer Pfeffer", "黒こしょう", "spices", "USDA FDC", "170931", 251, 3.3, 1.4, 63.9, 0.6, 0, 25.3, 10.4, 20, [], { calciumMg: 443, ironMg: 9.7, potassiumMg: 1329 }),
  ing("cinnamon-ceylon", "Ground Ceylon Cinnamon", "Ceylon Zimt gemahlen", "シナモンパウダー", "spices", "USDA FDC", "171320", 247, 1.2, 0.3, 80.6, 2.2, 0, 53.1, 4.0, 10, [], { calciumMg: 1002, ironMg: 8.3, potassiumMg: 431 }),
  ing("coffee-beans-roasted", "Whole Arabica Coffee Beans", "Röstkaffee Arabica", "焙煎コーヒー豆", "beverages", "USDA FDC", "171890", 2, 0.1, 0, 0.3, 0, 0, 0, 0.3, 2, [], { potassiumMg: 49 }),
  ing("matcha-powder", "Ceremonial Uji Matcha Powder", "Matcha Grünteepulver", "宇治抹茶", "beverages", "MEXT", "16036", 324, 5.3, 0.9, 38.5, 0, 0, 38.5, 29.6, 6, [], { calciumMg: 420, ironMg: 17.0, potassiumMg: 2700 }),
  ing("filtered-water", "Purified Filtered Water", "Trinkwasser", "水", "beverages", "USDA FDC", "173647", 0, 0, 0, 0, 0, 0, 0, 0, 0, []),
  ing("hops-pellets", "Cascade Hop Pellets", "Hopfenpellets", "ホップ", "beverages", "USDA FDC", "171320", 0, 0, 0, 0, 0, 0, 0, 0, 0, []),
  ing("baking-powder", "Aluminum-Free Baking Powder", "Backpulver", "ベーキングパウダー", "baking", "USDA FDC", "172803", 53, 0, 0, 27.7, 0, 0, 0.2, 0, 10600, [], { calciumMg: 5876 }),
  ing("dry-yeast", "Active Dry Baker's Yeast", "Trockenhefe", "ドライイースト", "baking", "USDA FDC", "175043", 325, 7.6, 1.0, 41.2, 0, 0, 26.9, 40.4, 51, [], { ironMg: 2.2, potassiumMg: 955 }),
  ing("vanilla-extract", "Pure Madagascar Vanilla Extract", "Bourbon-Vanilleextrakt", "バニラエッセンス", "baking", "USDA FDC", "173471", 288, 0.1, 0, 12.7, 12.7, 0, 0, 0.1, 9, []),
  ing("vitamin-c-ascorbic", "L-Ascorbic Acid (Vitamin C)", "Ascorbinsäure", "ビタミンC", "baking", "USDA FDC", "171320", 0, 0, 0, 0, 0, 0, 0, 0, 0, []),
];

export const INGREDIENT_BY_ID: Record<string, NutritionIngredient> = Object.fromEntries(
  NUTRITION_DATABASE.map((item) => [item.id, item])
);

export function searchIngredients(query: string, limit = 24): NutritionIngredient[] {
  const q = query.trim().toLowerCase();
  if (!q) return NUTRITION_DATABASE.slice(0, limit);
  return NUTRITION_DATABASE.filter(
    (item) =>
      item.name.toLowerCase().includes(q) ||
      item.nameDe.toLowerCase().includes(q) ||
      item.nameJa.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.source.toLowerCase().includes(q)
  ).slice(0, limit);
}

// FDA 2020 Reference Daily Values
const FDA_DV = {
  fat: 78,
  satFat: 20,
  cholesterol: 300,
  sodium: 2300,
  carbs: 275,
  fiber: 28,
  addedSugars: 50,
  protein: 50,
  vitaminD: 20,
  calcium: 1300,
  iron: 18,
  potassium: 4700,
};

export function calculateNutrition(
  items: RecipeItem[],
  servingSizeG: number,
  servingsPerContainer: number
): ComputedNutrition {
  const validItems = items.filter((i) => i.grams > 0);
  const totalGrams = validItems.reduce((sum, i) => sum + i.grams, 0) || 100;
  const safeServingG = Math.max(1, servingSizeG || 30);
  const safeServings = Math.max(1, servingsPerContainer || Math.max(1, Math.round(totalGrams / safeServingG)));

  const totals = {
    kcal: 0,
    kj: 0,
    fatG: 0,
    satFatG: 0,
    transFatG: 0,
    cholesterolMg: 0,
    carbsG: 0,
    sugarsG: 0,
    addedSugarsG: 0,
    fiberG: 0,
    proteinG: 0,
    sodiumMg: 0,
    saltG: 0,
    vitaminDMcg: 0,
    calciumMg: 0,
    ironMg: 0,
    potassiumMg: 0,
  };

  const allergenSet = new Set<AllergenCode>();

  const resolved = validItems.map((item) => {
    const base = INGREDIENT_BY_ID[item.ingredientId];
    const custom = item.customNutrition;
    const factor = item.grams / 100;

    const kcal = custom?.kcal ?? base?.kcal ?? 0;
    const kj = custom?.kj ?? base?.kj ?? Math.round(kcal * 4.184);
    const fatG = custom?.fatG ?? base?.fatG ?? 0;
    const satFatG = custom?.satFatG ?? base?.satFatG ?? 0;
    const transFatG = custom?.transFatG ?? base?.transFatG ?? 0;
    const cholesterolMg = custom?.cholesterolMg ?? base?.cholesterolMg ?? 0;
    const carbsG = custom?.carbsG ?? base?.carbsG ?? 0;
    const sugarsG = custom?.sugarsG ?? base?.sugarsG ?? 0;
    const addedSugarsG = custom?.addedSugarsG ?? base?.addedSugarsG ?? 0;
    const fiberG = custom?.fiberG ?? base?.fiberG ?? 0;
    const proteinG = custom?.proteinG ?? base?.proteinG ?? 0;
    const sodiumMg = custom?.sodiumMg ?? base?.sodiumMg ?? 0;
    const saltG = custom?.saltG ?? base?.saltG ?? Number(((sodiumMg * 2.5) / 1000).toFixed(2));
    const vitaminDMcg = custom?.vitaminDMcg ?? base?.vitaminDMcg ?? 0;
    const calciumMg = custom?.calciumMg ?? base?.calciumMg ?? 0;
    const ironMg = custom?.ironMg ?? base?.ironMg ?? 0;
    const potassiumMg = custom?.potassiumMg ?? base?.potassiumMg ?? 0;
    const allergens = custom?.allergens ?? base?.allergens ?? [];

    totals.kcal += kcal * factor;
    totals.kj += kj * factor;
    totals.fatG += fatG * factor;
    totals.satFatG += satFatG * factor;
    totals.transFatG += transFatG * factor;
    totals.cholesterolMg += cholesterolMg * factor;
    totals.carbsG += carbsG * factor;
    totals.sugarsG += sugarsG * factor;
    totals.addedSugarsG += addedSugarsG * factor;
    totals.fiberG += fiberG * factor;
    totals.proteinG += proteinG * factor;
    totals.sodiumMg += sodiumMg * factor;
    totals.saltG += saltG * factor;
    totals.vitaminDMcg += vitaminDMcg * factor;
    totals.calciumMg += calciumMg * factor;
    totals.ironMg += ironMg * factor;
    totals.potassiumMg += potassiumMg * factor;

    for (const a of allergens) allergenSet.add(a);

    return {
      name: item.customName || base?.name || "Custom Ingredient",
      nameDe: item.customName || base?.nameDe || "Eigene Zutat",
      nameJa: item.customName || base?.nameJa || "原材料",
      grams: item.grams,
      percent: Number(((item.grams / totalGrams) * 100).toFixed(1)),
      allergens,
    };
  });

  // Sort strictly descending by weight (required by FDA, EU LMIV 1169/2011, and Japan Food Labeling Act)
  resolved.sort((a, b) => b.grams - a.grams);

  const scale100 = 100 / totalGrams;
  const scaleServing = safeServingG / totalGrams;

  const r1 = (n: number) => Math.round(n * 10) / 10;
  const r2 = (n: number) => Math.round(n * 100) / 100;
  const r0 = (n: number) => Math.round(n);

  const per100g = {
    kcal: r0(totals.kcal * scale100),
    kj: r0(totals.kj * scale100),
    fatG: r1(totals.fatG * scale100),
    satFatG: r1(totals.satFatG * scale100),
    transFatG: r1(totals.transFatG * scale100),
    cholesterolMg: r0(totals.cholesterolMg * scale100),
    carbsG: r1(totals.carbsG * scale100),
    sugarsG: r1(totals.sugarsG * scale100),
    addedSugarsG: r1(totals.addedSugarsG * scale100),
    fiberG: r1(totals.fiberG * scale100),
    proteinG: r1(totals.proteinG * scale100),
    sodiumMg: r0(totals.sodiumMg * scale100),
    saltG: r2(totals.saltG * scale100),
    jpSaltG: r2(((totals.sodiumMg * scale100) * 2.54) / 1000),
    vitaminDMcg: r1(totals.vitaminDMcg * scale100),
    calciumMg: r0(totals.calciumMg * scale100),
    ironMg: r1(totals.ironMg * scale100),
    potassiumMg: r0(totals.potassiumMg * scale100),
  };

  const perServing = {
    kcal: r0(totals.kcal * scaleServing),
    kj: r0(totals.kj * scaleServing),
    fatG: r1(totals.fatG * scaleServing),
    satFatG: r1(totals.satFatG * scaleServing),
    transFatG: r1(totals.transFatG * scaleServing),
    cholesterolMg: r0(totals.cholesterolMg * scaleServing),
    carbsG: r1(totals.carbsG * scaleServing),
    sugarsG: r1(totals.sugarsG * scaleServing),
    addedSugarsG: r1(totals.addedSugarsG * scaleServing),
    fiberG: r1(totals.fiberG * scaleServing),
    proteinG: r1(totals.proteinG * scaleServing),
    sodiumMg: r0(totals.sodiumMg * scaleServing),
    saltG: r2(totals.saltG * scaleServing),
    jpSaltG: r2(((totals.sodiumMg * scaleServing) * 2.54) / 1000),
    vitaminDMcg: r1(totals.vitaminDMcg * scaleServing),
    calciumMg: r0(totals.calciumMg * scaleServing),
    ironMg: r1(totals.ironMg * scaleServing),
    potassiumMg: r0(totals.potassiumMg * scaleServing),
  };

  const dv = (val: number, ref: number) => Math.round((val / ref) * 100);
  const dvPercent = {
    fat: dv(perServing.fatG, FDA_DV.fat),
    satFat: dv(perServing.satFatG, FDA_DV.satFat),
    cholesterol: dv(perServing.cholesterolMg, FDA_DV.cholesterol),
    sodium: dv(perServing.sodiumMg, FDA_DV.sodium),
    carbs: dv(perServing.carbsG, FDA_DV.carbs),
    fiber: dv(perServing.fiberG, FDA_DV.fiber),
    addedSugars: dv(perServing.addedSugarsG, FDA_DV.addedSugars),
    protein: dv(perServing.proteinG, FDA_DV.protein),
    vitaminD: dv(perServing.vitaminDMcg, FDA_DV.vitaminD),
    calcium: dv(perServing.calciumMg, FDA_DV.calcium),
    iron: dv(perServing.ironMg, FDA_DV.iron),
    potassium: dv(perServing.potassiumMg, FDA_DV.potassium),
  };

  const usBig9 = Array.from(
    new Set(
      Array.from(allergenSet)
        .map((a) => US_BIG9_MAP[a])
        .filter((x): x is string => Boolean(x))
    )
  );
  const eu14 = Array.from(
    new Set(
      Array.from(allergenSet)
        .map((a) => EU_14_MAP[a])
        .filter((x): x is string => Boolean(x))
    )
  );
  const jpMandatory8 = Array.from(
    new Set(
      Array.from(allergenSet)
        .map((a) => JP_MANDATORY_8[a])
        .filter((x): x is string => Boolean(x))
    )
  );
  const jpRecommended20 = Array.from(
    new Set(
      Array.from(allergenSet)
        .map((a) => JP_RECOMMENDED_20[a])
        .filter((x): x is string => Boolean(x))
    )
  );

  return {
    totalGrams: r1(totalGrams),
    servingSizeG: safeServingG,
    servingsPerContainer: safeServings,
    per100g,
    perServing,
    dvPercent,
    sortedItems: resolved,
    detectedAllergens: {
      usBig9,
      eu14,
      jpMandatory8,
      jpRecommended20,
    },
  };
}

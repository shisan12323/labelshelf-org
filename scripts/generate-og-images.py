#!/usr/bin/env python3
"""
Generate 31 unique 1200x630 OG & showcase PNGs for LabelShelf (labelshelf.org).
Outputs:
  public/og/home.png
  public/og/pricing.png
  public/og/about.png
  public/og/labels/<slug>.png (28 unique preset images)
"""

import hashlib
import os
import textwrap
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OG_DIR = ROOT / "public" / "og"
LABELS_DIR = OG_DIR / "labels"
OG_DIR.mkdir(parents=True, exist_ok=True)
LABELS_DIR.mkdir(parents=True, exist_ok=True)

CREAM = (251, 249, 245)
WARM_CARD = (245, 240, 230)
ESPRESSO = (31, 29, 26)
MUTED = (87, 82, 75)
BORDER = (217, 207, 193)
TERRACOTTA = (180, 83, 9)
OLIVE = (63, 98, 18)
WHITE = (255, 255, 255)
CRIMSON = (185, 28, 28)
AMBER = (217, 119, 6)
GREEN = (21, 128, 61)


def load_font(size: int, bold: bool = False):
    candidates = (
        [
            "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
            "/System/Library/Fonts/Helvetica.ttc",
            "/Library/Fonts/Arial Bold.ttf",
        ]
        if bold
        else [
            "/System/Library/Fonts/Supplemental/Arial.ttf",
            "/System/Library/Fonts/Helvetica.ttc",
            "/Library/Fonts/Arial.ttf",
        ]
    )
    for path in candidates:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size)
            except Exception:
                pass
    return ImageFont.load_default()


FONT_BRAND = load_font(26, bold=True)
FONT_BADGE = load_font(19, bold=True)
FONT_TITLE = load_font(44, bold=True)
FONT_SUB = load_font(23, bold=False)
FONT_SMALL = load_font(18, bold=False)
FONT_CARD_H = load_font(26, bold=True)
FONT_CARD_B = load_font(18, bold=True)
FONT_CARD_T = load_font(16, bold=False)


def draw_base(badge: str, title: str, subtitle: str, accent: tuple[int, int, int], footer_note: str):
    img = Image.new("RGB", (1200, 630), CREAM)
    draw = ImageDraw.Draw(img)

    # Top accent bar
    draw.rectangle([0, 0, 1200, 12], fill=accent)

    # Decorative warm pantry panel on right
    draw.rectangle([680, 12, 1200, 630], fill=WARM_CARD)
    draw.line([680, 12, 680, 630], fill=BORDER, width=2)

    # Brand mark top-left
    draw.rounded_rectangle([54, 48, 96, 90], radius=9, fill=WHITE, outline=ESPRESSO, width=2)
    draw.rectangle([62, 56, 88, 65], fill=TERRACOTTA)
    draw.line([62, 72, 88, 72], fill=ESPRESSO, width=3)
    draw.line([62, 80, 80, 80], fill=OLIVE, width=3)
    draw.text((110, 54), "LabelShelf", fill=ESPRESSO, font=FONT_BRAND)
    draw.text((266, 59), "labelshelf.org", fill=MUTED, font=FONT_SMALL)

    # Badge pill
    bw = min(560, max(180, len(badge) * 12 + 36))
    draw.rounded_rectangle([54, 124, 54 + bw, 162], radius=18, fill=WARM_CARD, outline=BORDER, width=2)
    draw.text((72, 132), badge.upper(), fill=accent, font=FONT_BADGE)

    # Title wrapped
    y = 192
    for line in textwrap.wrap(title, width=24)[:3]:
        draw.text((54, y), line, fill=ESPRESSO, font=FONT_TITLE)
        y += 54

    # Subtitle wrapped
    y += 14
    for line in textwrap.wrap(subtitle, width=42)[:4]:
        draw.text((54, y), line, fill=MUTED, font=FONT_SUB)
        y += 32

    # Bottom footer strip on left
    draw.line([54, 550, 630, 550], fill=BORDER, width=2)
    draw.text((54, 568), footer_note, fill=MUTED, font=FONT_SMALL)
    return img, draw


def draw_fda_card(draw: ImageDraw.ImageDraw, kcal: str, rows: list[tuple[str, str]], allergen: str):
    x0, y0, x1, y1 = 735, 58, 1145, 574
    draw.rounded_rectangle([x0, y0, x1, y1], radius=8, fill=WHITE, outline=ESPRESSO, width=3)
    draw.text((x0 + 20, y0 + 18), "Nutrition Facts", fill=ESPRESSO, font=load_font(34, True))
    draw.rectangle([x0 + 18, y0 + 68, x1 - 18, y0 + 82], fill=ESPRESSO)
    draw.text((x0 + 20, y0 + 92), "Calories", fill=ESPRESSO, font=load_font(28, True))
    draw.text((x1 - 110, y0 + 88), kcal, fill=ESPRESSO, font=load_font(38, True))
    draw.rectangle([x0 + 18, y0 + 140, x1 - 18, y0 + 148], fill=ESPRESSO)
    ry = y0 + 162
    for name, val in rows:
        draw.text((x0 + 20, ry), name, fill=ESPRESSO, font=FONT_CARD_B)
        draw.text((x1 - 95, ry), val, fill=ESPRESSO, font=FONT_CARD_B)
        draw.line([x0 + 18, ry + 28, x1 - 18, ry + 28], fill=BORDER, width=2)
        ry += 38
    draw.rectangle([x0 + 18, y1 - 88, x1 - 18, y1 - 24], fill=WARM_CARD, outline=TERRACOTTA, width=2)
    draw.text((x0 + 30, y1 - 68), f"CONTAINS: {allergen}", fill=TERRACOTTA, font=FONT_CARD_B)


def draw_eu_card(draw: ImageDraw.ImageDraw, title: str, kj_kcal: str, salt: str, allergen: str):
    x0, y0, x1, y1 = 735, 62, 1145, 570
    draw.rounded_rectangle([x0, y0, x1, y1], radius=8, fill=WHITE, outline=ESPRESSO, width=3)
    draw.rectangle([x0 + 16, y0 + 16, x1 - 16, y0 + 64], fill=ESPRESSO)
    draw.text((x0 + 28, y0 + 28), title, fill=WHITE, font=FONT_CARD_B)
    rows = [
        ("Energy / Brennwert", kj_kcal),
        ("Fat / Fett", "18.4 g"),
        ("  of which saturates", "3.2 g"),
        ("Carbohydrate", "52.1 g"),
        ("  of which sugars", "14.6 g"),
        ("Protein / Eiweiss", "11.2 g"),
        ("Salt (Na x 2.5)", salt),
    ]
    ry = y0 + 84
    for k, v in rows:
        draw.text((x0 + 22, ry), k, fill=ESPRESSO, font=FONT_CARD_T)
        draw.text((x1 - 175, ry), v, fill=ESPRESSO, font=FONT_CARD_B)
        draw.line([x0 + 18, ry + 30, x1 - 18, ry + 30], fill=BORDER, width=1)
        ry += 44
    draw.rectangle([x0 + 18, y1 - 86, x1 - 18, y1 - 22], fill=(242, 245, 236), outline=OLIVE, width=2)
    draw.text((x0 + 28, y1 - 66), f"EU-14 BOLD: {allergen}", fill=OLIVE, font=FONT_CARD_B)


def draw_jp_card(draw: ImageDraw.ImageDraw, kcal: str, salt: str, sheet_label: str):
    x0, y0, x1, y1 = 735, 62, 1145, 570
    draw.rounded_rectangle([x0, y0, x1, y1], radius=6, fill=WHITE, outline=ESPRESSO, width=3)
    draw.rectangle([x0 + 16, y0 + 16, x1 - 16, y0 + 66], fill=ESPRESSO)
    draw.text((x0 + 28, y0 + 29), "JAPAN FOOD LABELING ACT", fill=WHITE, font=FONT_CARD_B)
    rows = [
        ("Energy (100g)", kcal),
        ("Protein", "8.4 g"),
        ("Total Fat", "21.6 g"),
        ("Carbohydrates", "56.2 g"),
        ("Salt Equivalent", salt),
        ("Mandatory 8 Allergens", "Wheat, Egg, Milk, Walnut"),
        ("Sheet Format", sheet_label),
    ]
    ry = y0 + 88
    for k, v in rows:
        draw.text((x0 + 22, ry), k, fill=ESPRESSO, font=FONT_CARD_B)
        draw.text((x0 + 215, ry), v, fill=MUTED, font=FONT_CARD_T)
        draw.line([x0 + 18, ry + 32, x1 - 18, ry + 32], fill=ESPRESSO, width=1)
        ry += 54


def draw_uk_card(draw: ImageDraw.ImageDraw):
    x0, y0, x1, y1 = 735, 66, 1145, 566
    draw.rounded_rectangle([x0, y0, x1, y1], radius=10, fill=WHITE, outline=ESPRESSO, width=3)
    draw.text((x0 + 24, y0 + 24), "UK FSA Traffic Light", fill=ESPRESSO, font=FONT_CARD_H)
    lozenges = [
        ("Fat", "11.2g", AMBER),
        ("Sat", "5.8g", CRIMSON),
        ("Sugar", "2.1g", GREEN),
        ("Salt", "0.6g", AMBER),
    ]
    for i, (lbl, val, col) in enumerate(lozenges):
        lx = x0 + 24 + i * 92
        draw.rounded_rectangle([lx, y0 + 84, lx + 82, y0 + 224], radius=14, fill=col)
        draw.text((lx + 18, y0 + 98), lbl, fill=WHITE, font=FONT_CARD_B)
        draw.rounded_rectangle([lx + 8, y0 + 132, lx + 74, y0 + 186], radius=8, fill=WHITE)
        draw.text((lx + 14, y0 + 148), val, fill=ESPRESSO, font=FONT_CARD_B)
    draw.line([x0 + 24, y0 + 258, x1 - 24, y0 + 258], fill=BORDER, width=2)
    draw.text((x0 + 24, y0 + 282), "Natasha's Law PPDS Allergens", fill=ESPRESSO, font=FONT_CARD_B)
    draw.text((x0 + 24, y0 + 318), "WHEAT, MILK, MUSTARD", fill=CRIMSON, font=FONT_CARD_H)
    draw.text((x0 + 24, y0 + 372), "Avery L7160 (21-up A4) Ready", fill=OLIVE, font=FONT_CARD_B)


def draw_candle_card(draw: ImageDraw.ImageDraw, is_clp: bool, subtitle: str):
    x0, y0, x1, y1 = 735, 62, 1145, 568
    draw.rounded_rectangle([x0, y0, x1, y1], radius=10, fill=WHITE, outline=ESPRESSO, width=3)
    if is_clp:
        draw.rectangle([x0 + 18, y0 + 18, x1 - 18, y0 + 74], fill=(254, 242, 242), outline=CRIMSON, width=3)
        draw.text((x0 + 34, y0 + 32), "WARNING · EU CLP", fill=CRIMSON, font=FONT_CARD_H)
        # Two red GHS diamonds
        for cx in (855, 1025):
            cy = 225
            pts = [(cx, cy - 62), (cx + 62, cy), (cx, cy + 62), (cx - 62, cy)]
            draw.polygon(pts, fill=WHITE, outline=CRIMSON)
            for off in range(1, 7):
                p2 = [(cx, cy - 62 + off), (cx + 62 - off, cy), (cx, cy + 62 - off), (cx - 62 + off, cy)]
                draw.polygon(p2, outline=CRIMSON)
        draw.text((845, 200), "!", fill=ESPRESSO, font=load_font(48, True))
        draw.ellipse([1008, 212, 1044, 236], fill=ESPRESSO)
        draw.text((x0 + 24, 330), subtitle, fill=ESPRESSO, font=FONT_CARD_B)
        draw.text((x0 + 24, 368), "H317: May cause allergic skin reaction", fill=MUTED, font=FONT_CARD_T)
        draw.text((x0 + 24, 400), "H412: Harmful to aquatic life", fill=MUTED, font=FONT_CARD_T)
        draw.text((x0 + 24, 450), "UFI: 4K9P-802M-700A-V19X", fill=TERRACOTTA, font=FONT_CARD_B)
    else:
        draw.rectangle([x0 + 18, y0 + 18, x1 - 18, y0 + 88], fill=ESPRESSO)
        draw.polygon([(x0 + 58, y0 + 32), (x0 + 82, y0 + 74), (x0 + 34, y0 + 74)], fill=AMBER)
        draw.text((x0 + 52, y0 + 46), "!", fill=ESPRESSO, font=FONT_CARD_H)
        draw.text((x0 + 104, y0 + 38), "WARNING", fill=WHITE, font=load_font(30, True))
        bullets = [
            "Burn within sight.",
            "Keep away from flammable objects.",
            "Keep away from children and pets.",
            "Trim wick to 1/4 in (6mm).",
            "Max 4 hours burn at a time.",
        ]
        by = y0 + 118
        for b in bullets:
            draw.ellipse([x0 + 28, by + 6, x0 + 38, by + 16], fill=TERRACOTTA)
            draw.text((x0 + 50, by), b, fill=ESPRESSO, font=FONT_CARD_B)
            by += 52
        draw.text((x0 + 28, y1 - 54), "ASTM F2417 · Avery 5160 (30-up)", fill=OLIVE, font=FONT_CARD_B)


def draw_cosmetics_card(draw: ImageDraw.ImageDraw, pao: str, heading: str):
    x0, y0, x1, y1 = 735, 62, 1145, 568
    draw.rounded_rectangle([x0, y0, x1, y1], radius=10, fill=WHITE, outline=ESPRESSO, width=3)
    draw.rectangle([x0 + 18, y0 + 18, x1 - 18, y0 + 30], fill=OLIVE)
    draw.text((x0 + 24, y0 + 48), heading, fill=ESPRESSO, font=FONT_CARD_H)
    draw.text((x0 + 24, y0 + 92), "INGREDIENTS (INCI):", fill=OLIVE, font=FONT_CARD_B)
    inci_lines = [
        "Sodium Olivate, Sodium Cocoate,",
        "Aqua, Butyrospermum Parkii Butter,",
        "Glycerin, Calendula Officinalis,",
        "Tocopherol, Linalool*, Limonene*",
    ]
    iy = y0 + 132
    for ln in inci_lines:
        draw.text((x0 + 24, iy), ln, fill=ESPRESSO, font=FONT_CARD_T)
        iy += 34
    # PAO jar icon
    jx, jy = x1 - 120, y1 - 140
    draw.rectangle([jx, jy + 22, jx + 82, jy + 92], outline=ESPRESSO, width=3)
    draw.line([jx, jy + 22, jx + 74, jy], fill=ESPRESSO, width=4)
    draw.text((jx + 18, jy + 46), pao, fill=ESPRESSO, font=FONT_CARD_H)
    draw.text((x0 + 24, y1 - 92), "e 125g / 4.5 OZ", fill=ESPRESSO, font=FONT_CARD_H)
    draw.text((x0 + 24, y1 - 52), "EU 1223/2009 · FDA INCI", fill=MUTED, font=FONT_CARD_T)


def draw_garment_card(draw: ImageDraw.ImageDraw):
    x0, y0, x1, y1 = 735, 62, 1145, 568
    draw.rounded_rectangle([x0, y0, x1, y1], radius=10, fill=WHITE, outline=ESPRESSO, width=3)
    draw.text((x0 + 28, y0 + 34), "ISO 3758 GARMENT CARE", fill=ESPRESSO, font=FONT_CARD_H)
    draw.text((x0 + 28, y0 + 82), "70% Organic Linen · 30% Cotton", fill=MUTED, font=FONT_CARD_B)
    # 5 care symbol boxes
    syms = ["30C", "NO BL", "NO DR", "IRON", "DRY P"]
    for i, s in enumerate(syms):
        sx = x0 + 22 + i * 74
        draw.rounded_rectangle([sx, y0 + 150, sx + 64, y0 + 224], radius=8, fill=WARM_CARD, outline=ESPRESSO, width=2)
        draw.text((sx + 10, y0 + 178), s, fill=ESPRESSO, font=load_font(15, True))
    draw.line([x0 + 24, y0 + 266, x1 - 24, y0 + 266], fill=BORDER, width=2)
    draw.text((x0 + 28, y0 + 294), "Vector SVG for Satin Ribbon", fill=OLIVE, font=FONT_CARD_B)
    draw.text((x0 + 28, y0 + 336), "Made in Portugal · RN 14820", fill=ESPRESSO, font=FONT_CARD_B)


def draw_sheet_grid_card(draw: ImageDraw.ImageDraw, sheet_name: str, cols: int, rows: int, spec_text: str):
    x0, y0, x1, y1 = 735, 58, 1145, 574
    draw.rounded_rectangle([x0, y0, x1, y1], radius=8, fill=WHITE, outline=ESPRESSO, width=3)
    draw.text((x0 + 22, y0 + 20), sheet_name, fill=ESPRESSO, font=FONT_CARD_H)
    draw.text((x0 + 22, y0 + 54), spec_text, fill=TERRACOTTA, font=FONT_CARD_B)
    gx0, gy0, gx1, gy1 = x0 + 28, y0 + 96, x1 - 28, y1 - 36
    cell_w = (gx1 - gx0 - (cols - 1) * 10) / cols
    cell_h = (gy1 - gy0 - (rows - 1) * 8) / rows
    for r in range(rows):
        for c in range(cols):
            cx0 = int(gx0 + c * (cell_w + 10))
            cy0 = int(gy0 + r * (cell_h + 8))
            cx1 = int(cx0 + cell_w)
            cy1 = int(cy0 + cell_h)
            draw.rounded_rectangle([cx0, cy0, cx1, cy1], radius=4, fill=WARM_CARD, outline=ESPRESSO, width=1)
            draw.rectangle([cx0 + 5, cy0 + 5, cx0 + int(cell_w * 0.45), cy0 + 11], fill=TERRACOTTA)


# 1. Core pages
def generate_core_images():
    # home.png
    img, draw = draw_base(
        "USDA FDC · BLS 4.0 · MEXT",
        "Compliance Nutrition & Product Label Studio",
        "Food Nutrition, Candle Safety, Cosmetics INCI & Garment Care on 300 DPI Avery & A-One sheets.",
        TERRACOTTA,
        "labelshelf.org · 87 Official Ingredients · 6 Languages",
    )
    draw_fda_card(
        draw,
        "240",
        [("Total Fat", "11g  14%"), ("Sodium", "135mg 6%"), ("Total Carb", "31g  11%"), ("Added Sugars", "7g   14%"), ("Protein", "6g   12%")],
        "TREE NUTS (WALNUT, ALMOND)",
    )
    img.save(OG_DIR / "home.png", "PNG", optimize=True)

    # pricing.png
    img, draw = draw_base(
        "One-Time Credit Packs",
        "Pay Once Per Batch Season — Never Expires",
        "Maker ($9 / 30 credits), Kitchen ($24 / 100 credits), Brand ($59 / 300 credits).",
        OLIVE,
        "labelshelf.org/pricing · 10 Free Welcome Credits Included",
    )
    draw_sheet_grid_card(draw, "300 DPI Print License", 2, 5, "Avery 5160 / 5163 / 5164 / L7160 / A-One")
    img.save(OG_DIR / "pricing.png", "PNG", optimize=True)

    # about.png
    img, draw = draw_base(
        "Open-Source Reference Data",
        "Built on USDA, German BLS 4.0 & Japan MEXT",
        "Transparent macro, salt conversion, and allergen mapping for small-batch makers worldwide.",
        OLIVE,
        "labelshelf.org/about · CC BY 4.0 & Public Domain Sources",
    )
    draw_eu_card(draw, "BLS 4.0 + USDA + MEXT", "1842 kJ / 440 kcal", "0.42 g", "GLUTEN, NUTS")
    img.save(OG_DIR / "about.png", "PNG", optimize=True)


PRESET_SPECS = [
    ("fda-nutrition-facts-label-maker", "US FDA 21 CFR 101.9", "FDA Nutrition Facts Label Maker", "2020 vertical format with %DV, Added Sugars & Big-9 allergens.", "fda", ("240", "TREE NUTS")),
    ("eu-lmiv-nutrition-table-generator", "EU Reg. 1169/2011", "EU LMIV Nutrition Table Generator", "Big-7 kJ/kcal table, salt conversion & bolded EU-14 allergens.", "eu", ("2260 kJ / 540 kcal", "0.18 g", "NUTS, MILK, SOY")),
    ("german-naehrwerttabelle-bls-rechner", "BLS 4.0 · DE LMIV", "Nährwerttabelle BLS 4.0 Rechner", "Big-7 Nährwerte je 100g & fettgedruckte Allergene auf A4.", "eu", ("1790 kJ / 428 kcal", "0.55 g", "GLUTEN, WALNÜSSE")),
    ("japan-shokuhin-hyoji-label-maker", "Japan 食品表示法 · MEXT", "Japan Food Labeling Act Maker", "MEXT nutrition box, 8 mandatory allergens & A-One 28912 A4.", "jp", ("412 kcal", "0.35 g", "A-One 28912 (12-up)")),
    ("uk-traffic-light-nutrition-label", "UK FSA · Natasha's Law", "UK Traffic Light Nutrition Label", "Green/Amber/Red lozenges with %RI & bold PPDS allergens.", "uk", ()),
    ("canada-bilingual-nutrition-facts", "CFIA · EN / FR", "Canada Bilingual Nutrition Facts", "Side-by-side English & French Valeur nutritive with %DV.", "fda", ("185", "TREE NUTS (ALMOND)")),
    ("candle-warning-label-astm-maker", "US ASTM F2417", "ASTM F2417 Candle Warning Label", "Bottom-of-jar flame safety stickers on Avery 5160 sheets.", "astm", ()),
    ("eu-clp-candle-hazard-label", "EU / UK CLP 1272/2008", "EU CLP Candle Hazard Label", "Red-bordered GHS07/GHS09 diamonds, UFI & H/P statements.", "clp", ("Scented Wax CLP",)),
    ("cosmetics-inci-label-generator", "EU 1223/2009 · INCI", "Cosmetics INCI Label Generator", "Descending INCI botanicals, vector PAO 12M jar & batch code.", "cosmetics", ("12M", "Botanical Hand Balm")),
    ("handmade-soap-label-maker", "Cold-Process INCI", "Handmade Soap Label Maker", "Saponified INCI oils, cured net weight & Avery 5163 bars.", "cosmetics", ("12M", "Olive & Clay Soap")),
    ("garment-care-wash-label-iso", "ISO 3758 · Textile", "ISO 3758 Garment Care Label", "5 vector laundry symbols + fiber composition % & origin.", "garment", ()),
    ("coffee-roaster-bag-label-maker", "Coffee Roastery · FDA", "Coffee Roaster Bag Label Maker", "12 oz / 340g net weight, roast batch & Avery 5164 sheets.", "fda", ("5", "NONE (100% ARABICA)")),
    ("bakery-bread-allergen-label", "Cottage Bakery · Big-9", "Bakery & Bread Allergen Label", "Sourdough baker's formula with Wheat & Sesame auto-flags.", "fda", ("130", "WHEAT, SESAME")),
    ("honey-jar-nutrition-label", "Apiary · Raw Honey", "Honey Jar Nutrition Label Maker", "1 tbsp (21g) serving facts & dual weight oz/g for hex jars.", "fda", ("64", "NONE (PURE HONEY)")),
    ("olive-oil-bottle-label-eu", "EU Olive Oil · LMIV", "EU Olive Oil Bottle Label Maker", "3699 kJ / 884 kcal estate olive oil Big-7 & harvest lot.", "eu", ("3699 kJ / 884 kcal", "0.01 g", "NONE")),
    ("jam-preserve-jar-label-maker", "Jams & Preserves", "Jam & Preserve Jar Label Maker", "Separates natural fruit sugars from Added Sugars %DV.", "fda", ("45", "NONE (FRUIT JAM)")),
    ("chocolate-bar-nutrition-label", "Bean-to-Bar · FDA", "Chocolate Bar Nutrition Label", "70% dark & milk chocolate macros from cocoa mass & butter.", "fda", ("190", "MILK / SOY CHECK")),
    ("craft-beer-can-nutrition-label", "Brewery · Gluten Alert", "Craft Beer Can Nutrition Label", "Per-can kJ/kcal energy with bolded MALTED BARLEY (GLUTEN).", "eu", ("152 kJ / 36 kcal", "0.02 g", "BARLEY (GLUTEN)")),
    ("dietary-supplement-facts-maker", "Protein & Blends", "Dietary Supplement Facts Maker", "Per-scoop whey, pea protein, collagen & matcha macros.", "fda", ("110", "MILK (WHEY)")),
    ("pet-food-guaranteed-analysis-label", "Pet Treats · Bakery", "Pet Food & Dog Treat Label Maker", "Crude protein, fat, fiber % & per-biscuit calories.", "fda", ("65", "PEANUTS, EGGS")),
    ("spice-blend-jar-label-maker", "Spices & Rubs", "Spice Blend & Seasoning Label", "Exact sodium per 1/2 tsp & Mustard/Sesame allergen audit.", "fda", ("5", "MUSTARD (EU-14)")),
    ("essential-oil-clp-bottle-label", "Aromatherapy · CLP", "Essential Oil CLP Bottle Label", "10ml dropper GHS02/07/09 red diamonds & DANGER UFI.", "clp", ("10ml Essential Oil CLP",)),
    ("skincare-serum-inci-label", "Skincare · INCI 6M", "Skincare Serum INCI Label Maker", "30ml dropper botanical INCI list & 6M PAO open-jar icon.", "cosmetics", ("6M", "Rosehip Night Serum")),
    ("avery-5160-nutrition-sheet-pdf", "Avery 5160 · 30-Up", "Avery 5160 Nutrition Sheet PDF", "Exact 3 x 10 US Letter grid (2.625 x 1 in) at 300 DPI.", "sheet", ("Avery 5160 (30-Up)", 3, 7, "2.625 x 1 in · US Letter")),
    ("avery-5163-shipping-food-label", "Avery 5163 · 10-Up", "Avery 5163 Food Label Sheet PDF", "Exact 2 x 5 US Letter grid (4 x 2 in) for pouches & jars.", "sheet", ("Avery 5163 (10-Up)", 2, 5, "4 x 2 in · US Letter")),
    ("avery-l7160-a4-eu-label-sheet", "Avery L7160 · 21-Up A4", "Avery L7160 A4 EU Label Sheet", "Millimeter-exact 3 x 7 ISO A4 grid (63.5 x 38.1 mm).", "sheet", ("Avery L7160 (21-Up A4)", 3, 7, "63.5 x 38.1 mm · ISO A4")),
    ("a-one-28912-japan-label-sheet", "A-One 28912 · 12-Up A4", "A-One 28912 Japan Label Sheet", "Exact 2 x 6 Japanese A4 grid (86.4 x 42.3 mm) at 300 DPI.", "sheet", ("A-One 28912 (12-Up A4)", 2, 6, "86.4 x 42.3 mm · A4 JP")),
    ("allergen-bolding-ingredient-checker", "US Big-9 · EU-14 · JP 28", "Allergen Bolding Checker", "Descending-weight sort + cross-border allergen audit.", "eu", ("1980 kJ / 473 kcal", "0.62 g", "ALMOND, SESAME, SOY")),
    ("canada-fop-nutrition-symbol-generator", "CA · Mandatory Jan 2026", "Canada FOP Nutrition Symbol", "CFIA >=15% DV High-In magnifying glass & EN/FR panel.", "fda", ("175", "HIGH IN SUGARS/SAT FAT")),
    ("eu-2026-cosmetic-fragrance-allergen-label", "EU 2023/1545 · July 2026", "EU 2026 Cosmetic Allergen INCI", "80+ fragrance allergens (>0.001% leave-on) & PAO 12M.", "cosmetics", ("12M", "Neroli Botanical Oil")),
    ("australia-fsanz-nutrition-panel-maker", "AU / NZ · FSANZ & PEAL", "Australia FSANZ Nutrition Panel", "Per Serving & Per 100g kJ energy with PEAL bold allergens.", "eu", ("1860 kJ / 445 kcal", "0.42 g", "ALMONDS, GLUTEN")),
    ("amazon-fba-fnsku-product-label-sheet", "Amazon FBA · Avery 5160", "Amazon FBA 30-Up Label Sheet", "2.625 x 1 in US Letter compliance, lot & EXP stickers.", "sheet", ("Avery 5160 FBA (30-Up)", 3, 8, "FBA Lot & Compliance 300 DPI")),
    ("eu-clp-2026-reed-diffuser-ufi-label", "EU CLP 2026 · UFI & GHS", "EU CLP Reed Diffuser Label", "GHS02/07/09 red diamonds, 16-char UFI & EUH208 on A4.", "clp", ("100ml Diffuser CLP 2026",)),
    ("eu-gpsr-product-safety-label-maker", "EU GPSR 2023/988", "EU GPSR Product Safety Label", "Batch #, EURP contact & 6-language EU warnings in SVG.", "clp", ("EU GPSR 2023/988 Label",)),
    ("osha-ghs-secondary-container-label", "US OSHA 1910.1200", "OSHA GHS Secondary Label", "DANGER/WARNING banner, red GHS diamonds & SDS statements.", "clp", ("OSHA HCS 2024 Container",)),
    ("france-epr-triman-packaging-label", "FR · Loi AGEC Triman", "France EPR Triman Info-Tri", "PENSEZ AU TRI sorting block & Citeo/Refashion IDU SVG.", "clp", ("France EPR Info-Tri",)),
    ("eu-ce-ukca-compliance-product-label", "EU CE · UK UKCA", "EU CE & UKCA Nameplate", "Model #, rating specs, CE, UKCA & WEEE vector nameplate.", "clp", ("CE / UKCA Rating Plate",)),
]


def generate_preset_images():
    for idx, (slug, badge, title, subtitle, kind, extra) in enumerate(PRESET_SPECS):
        accent = TERRACOTTA if idx % 2 == 0 else OLIVE
        img, draw = draw_base(
            badge,
            title,
            subtitle,
            accent,
            f"labelshelf.org/labels/{slug} · 300 DPI PDF",
        )
        if kind == "fda":
            kcal, allergen = extra
            draw_fda_card(
                draw,
                kcal,
                [
                    ("Total Fat", f"{4 + (idx % 12)}g  {5 + (idx % 15)}%"),
                    ("Sodium", f"{35 + idx * 9}mg {2 + (idx % 10)}%"),
                    ("Total Carb", f"{12 + (idx % 24)}g  {4 + (idx % 12)}%"),
                    ("Added Sugars", f"{idx % 11}g   {(idx % 11) * 2}%"),
                    ("Protein", f"{3 + (idx % 14)}g  {6 + (idx % 20)}%"),
                ],
                allergen,
            )
        elif kind == "eu":
            kj_kcal, salt, allergen = extra
            draw_eu_card(draw, f"LMIV 1169/2011 · #{idx + 1}", kj_kcal, salt, allergen)
        elif kind == "jp":
            kcal, salt, sheet_lbl = extra
            draw_jp_card(draw, kcal, salt, sheet_lbl)
        elif kind == "uk":
            draw_uk_card(draw)
        elif kind == "astm":
            draw_candle_card(draw, False, "ASTM F2417")
        elif kind == "clp":
            draw_candle_card(draw, True, extra[0])
        elif kind == "cosmetics":
            draw_cosmetics_card(draw, extra[0], extra[1])
        elif kind == "garment":
            draw_garment_card(draw)
        elif kind == "sheet":
            sname, cols, rows, spec = extra
            draw_sheet_grid_card(draw, sname, cols, rows, spec)

        img.save(LABELS_DIR / f"{slug}.png", "PNG", optimize=True)


def verify_uniqueness():
    files = sorted(list(OG_DIR.glob("*.png")) + list(LABELS_DIR.glob("*.png")))
    hashes = {}
    for f in files:
        h = hashlib.sha256(f.read_bytes()).hexdigest()
        if h in hashes:
            raise SystemExit(f"DUPLICATE HASH: {f} matches {hashes[h]}")
        hashes[h] = f
    print(f"Generated {len(files)} unique 1200x630 OG PNGs — 100% unique SHA-256 hashes verified.")
    for f in files[:5]:
        h = hashlib.sha256(f.read_bytes()).hexdigest()[:16]
        print(f"  {f.relative_to(ROOT)} -> {h}...")


if __name__ == "__main__":
    generate_core_images()
    generate_preset_images()
    verify_uniqueness()

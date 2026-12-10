#!/usr/bin/env python3
"""
Generate 40 unique high-resolution native EU & Nordic label assets for LabelShelf (labelshelf.org):
  - 10 unique 1200x630 PNG OG images at:
      public/og/eu/<locale>-<slug>.png
  - 30 unique 1200x750 WebP walkthrough visuals at:
      public/img-eu/<locale>-<slug>/{label,allergens,sheet}.webp

Verifies exact dimensions and 40/40 unique SHA-256 hashes.
"""

import hashlib
import os
import textwrap
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OG_EU_DIR = ROOT / "public" / "og" / "eu"
IMG_EU_DIR = ROOT / "public" / "img-eu"
OG_EU_DIR.mkdir(parents=True, exist_ok=True)
IMG_EU_DIR.mkdir(parents=True, exist_ok=True)

UNICODE_FONT = "/System/Library/Fonts/Supplemental/Arial Unicode.ttf"
FALLBACK_FONT = "/System/Library/Fonts/Helvetica.ttc"

WHITE = (255, 255, 255)
INK = (24, 22, 20)
MUTED = (88, 82, 74)
BORDER = (218, 210, 198)


def font(size: int) -> ImageFont.FreeTypeFont:
    for path in (UNICODE_FONT, FALLBACK_FONT):
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size)
            except Exception:
                pass
    return ImageFont.load_default()


def draw_bold_text(draw: ImageDraw.ImageDraw, pos: tuple[int, int], text: str, fnt, fill):
    """Simulate crisp bold weight using Arial Unicode (which guarantees full EU/Nordic/Polish diacritics)."""
    x, y = pos
    draw.text((x, y), text, font=fnt, fill=fill)
    draw.text((x + 1, y), text, font=fnt, fill=fill)


EU_SPECS = [
    {
        "locale": "de",
        "slug": "naehrwerttabelle-lmiv-rechner",
        "country": "DEUTSCHLAND · EU LMIV 1169/2011",
        "accent": (20, 83, 45),       # Deep forest green
        "tint": (244, 249, 245),
        "panel": (236, 244, 238),
        "title": "Nährwerttabelle LMIV Rechner",
        "subtitle": "BLS 4.0 Big-7 Werte je 100 g, 14 Allergene fett & Avery L7160 A4.",
        "product": "Dinkel-Walnuss Knuspermüsli (400 g)",
        "table_title": "Nährwerte je 100 g",
        "rows": [
            ("Brennwert", "1782 kJ / 426 kcal"),
            ("Fett", "14,2 g"),
            ("  davon gesättigte Fettsäuren", "1,8 g"),
            ("Kohlenhydrate", "59,4 g"),
            ("  davon Zucker", "15,1 g"),
            ("Eiweiß", "12,3 g"),
            ("Salz (Natrium × 2,5)", "0,52 g"),
        ],
        "allergen_tag": "EU-14 ALLERGENE FETT",
        "allergen_text": "DINKELMEHL (GLUTEN), HAFERFLOCKEN, WALNÜSSE",
        "ingredients": [
            ("DINKELMEHL Type 630 (GLUTEN)", 39.3, True),
            ("HAFERFLOCKEN Kernig (GLUTEN)", 29.5, True),
            ("Blütenhonig (BLS 4.0)", 14.7, False),
            ("WALNUSSKERNE (SCHALENFRÜCHTE)", 11.1, True),
            ("Sonnenblumenöl", 4.9, False),
            ("Meersalz", 0.5, False),
        ],
        "sheet_title": "Avery Zweckform L7160 · DIN A4 (21-fach)",
        "sheet_spec": "63,5 × 38,1 mm · 3 × 7 Raster · 300 DPI PDF · 1,2 mm x-Höhe",
        "statute_note": "VO (EU) 1169/2011 Art. 31 Abs. 4 · BLS 4.0 (CC BY 4.0)",
    },
    {
        "locale": "fr",
        "slug": "etiquette-nutritionnelle-inco",
        "country": "FRANCE · RÈGLEMENT INCO 1169/2011",
        "accent": (30, 58, 138),      # French navy blue
        "tint": (244, 247, 253),
        "panel": (235, 241, 252),
        "title": "Étiquette Nutritionnelle INCO",
        "subtitle": "Valeurs pour 100 g kJ/kcal, 14 allergènes en gras & planche A4 L7160.",
        "product": "Pâte à Tartiner Noisette Cacao (220 g e)",
        "table_title": "Valeurs nutritionnelles / 100 g",
        "rows": [
            ("Énergie", "2214 kJ / 531 kcal"),
            ("Matières grasses", "37,8 g"),
            ("  dont acides gras saturés", "4,4 g"),
            ("Glucides", "36,2 g"),
            ("  dont sucres", "32,5 g"),
            ("Protéines", "11,4 g"),
            ("Sel (Sodium × 2,5)", "0,18 g"),
        ],
        "allergen_tag": "14 ALLERGÈNES EN GRAS",
        "allergen_text": "NOISETTES, LAIT ÉCRÉMÉ, LÉCITHINE DE SOJA",
        "ingredients": [
            ("NOISETTES torréfiées (FRUITS À COQUE)", 47.4, True),
            ("Sucre de canne bio", 28.0, False),
            ("Poudre de cacao maigre", 9.5, False),
            ("Huile de tournesol", 7.8, False),
            ("LAIT écrémé en poudre", 6.5, True),
            ("Lécithine de SOJA", 0.8, True),
        ],
        "sheet_title": "Planche A4 Avery L7160 · 21 étiquettes",
        "sheet_spec": "63,5 × 38,1 mm · Grille 3 × 7 · PDF 300 DPI · Hauteur x ≥ 1,2 mm",
        "statute_note": "Règlement INCO (UE) 1169/2011 · DGCCRF · QUID Art. 22",
    },
    {
        "locale": "es",
        "slug": "etiqueta-nutricional-alergenos",
        "country": "ESPAÑA · AESAN / UE 1169/2011",
        "accent": (180, 83, 9),       # Warm terracotta ochre
        "tint": (253, 248, 243),
        "panel": (250, 240, 229),
        "title": "Etiqueta Nutricional y Alérgenos",
        "subtitle": "Tabla por 100 g AESAN, 14 alérgenos en negrita y pliego A4 Avery L7160.",
        "product": "Granola Artesanal de Almendra y Miel (350 g e)",
        "table_title": "Información nutricional / 100 g",
        "rows": [
            ("Valor energético", "1896 kJ / 453 kcal"),
            ("Grasas", "21,6 g"),
            ("  de las cuales saturadas", "2,8 g"),
            ("Hidratos de carbono", "51,8 g"),
            ("  de los cuales azúcares", "14,9 g"),
            ("Proteínas", "11,7 g"),
            ("Sal (Sodio × 2,5)", "0,64 g"),
        ],
        "allergen_tag": "14 ALÉRGENOS EN NEGRITA",
        "allergen_text": "AVENA (GLUTEN), ALMENDRAS, SÉSAMO",
        "ingredients": [
            ("Copos de AVENA integral (GLUTEN)", 51.6, True),
            ("ALMENDRAS crudas (FRUTOS DE CÁSCARA)", 17.7, True),
            ("Miel cruda milflores", 16.1, False),
            ("Aceite de oliva virgen extra", 7.7, False),
            ("Semillas de SÉSAMO blanco", 4.8, True),
            ("Canela de Ceilán y sal marina", 2.1, False),
        ],
        "sheet_title": "Pliego A4 Avery L7160 · 21 etiquetas",
        "sheet_spec": "63,5 × 38,1 mm · Retícula 3 × 7 · PDF 300 DPI · Letra ≥ 1,2 mm",
        "statute_note": "Reglamento (UE) 1169/2011 · AESAN · RD 126/2015",
    },
    {
        "locale": "pl",
        "slug": "tabela-wartosci-odzywczych-etykieta",
        "country": "POLSKA · GIS / IJHARS · UE 1169/2011",
        "accent": (159, 18, 57),      # Deep crimson rose
        "tint": (253, 245, 247),
        "panel": (249, 236, 240),
        "title": "Tabela Wartości Odżywczych UE",
        "subtitle": "Wartość odżywcza w 100 g (kJ/kcal), 14 alergenów i arkusz A4 L7160.",
        "product": "Piernik Miodowo-Orzechowy z Żyta (320 g e)",
        "table_title": "Wartość odżywcza w 100 g",
        "rows": [
            ("Wartość energetyczna", "1589 kJ / 380 kcal"),
            ("Tłuszcz", "17,2 g"),
            ("  w tym kwasy nasycone", "6,3 g"),
            ("Węglowodany", "47,9 g"),
            ("  w tym cukry", "20,8 g"),
            ("Białko", "8,1 g"),
            ("Sól (Sód × 2,5)", "0,44 g"),
        ],
        "allergen_tag": "14 ALERGENÓW POGRUBIONYCH",
        "allergen_text": "MĄKA ŻYTNIA (GLUTEN), ORZECHY WŁOSKIE, MASŁO (MLEKO), JAJA",
        "ingredients": [
            ("Mąka ŻYTNIA razowa (GLUTEN)", 38.9, True),
            ("Miód wielokwiatowy naturalny", 23.6, False),
            ("JAJA kurze całe", 13.9, True),
            ("ORZECHY WŁOSKIE łuskane", 11.1, True),
            ("MASŁO śmietankowe (MLEKO)", 9.7, True),
            ("Cynamon cejloński i proszek do pieczenia", 2.8, False),
        ],
        "sheet_title": "Arkusz A4 Avery L7160 · 21 etykiet",
        "sheet_spec": "63,5 × 38,1 mm · Siatka 3 × 7 · PDF 300 DPI · Czcionka ≥ 1,2 mm",
        "statute_note": "Rozporządzenie UE 1169/2011 · GIS / IJHARS · QUID",
    },
    {
        "locale": "nl",
        "slug": "voedingswaardetabel-etiket-maken",
        "country": "NEDERLAND & BE · NVWA / EU 1169/2011",
        "accent": (194, 65, 12),      # Dutch burnt orange
        "tint": (254, 247, 242),
        "panel": (251, 239, 230),
        "title": "Voedingswaardetabel Etiket Maken",
        "subtitle": "NVWA Big-7 tabel per 100 g, 14 vetgedrukte allergenen & Avery L7160 A4.",
        "product": "Ambachtelijke Speculaas-Amandelkoek (250 g e)",
        "table_title": "Voedingswaarden per 100 g",
        "rows": [
            ("Energie", "1874 kJ / 448 kcal"),
            ("Vetten", "23,6 g"),
            ("  waarvan verzadigd", "11,4 g"),
            ("Koolhydraten", "52,4 g"),
            ("  waarvan suikers", "20,1 g"),
            ("Eiwitten", "6,8 g"),
            ("Zout (Natrium × 2,5)", "0,65 g"),
        ],
        "allergen_tag": "14 ALLERGENEN VETGEDRUKT",
        "allergen_text": "TARWEBLOEM (GLUTEN), ROOMBOTER (MELK), AMANDELEN",
        "ingredients": [
            ("TARWEBLOEM (GLUTEN)", 40.6, True),
            ("ROOMBOTER ongezouten (MELK)", 21.1, True),
            ("Donkere basterdsuiker", 19.5, False),
            ("AMANDELEN heel (NOTEN)", 11.4, True),
            ("Volle MELK 3,5%", 4.9, True),
            ("Ceylon kaneel en zeezout", 2.5, False),
        ],
        "sheet_title": "Avery L7160 A4 Vel · 21 etiketten",
        "sheet_spec": "63,5 × 38,1 mm · 3 × 7 Raster · 300 DPI PDF · x-hoogte ≥ 1,2 mm",
        "statute_note": "EU-verordening 1169/2011 · NVWA / FAVV · Warenwet",
    },
    {
        "locale": "it",
        "slug": "tabella-nutrizionale-etichetta-ue",
        "country": "ITALIA · REG. UE 1169/2011 · QUID",
        "accent": (63, 98, 18),       # Tuscan olive green
        "tint": (247, 250, 241),
        "panel": (239, 245, 229),
        "title": "Tabella Nutrizionale UE 1169/2011",
        "subtitle": "Valori medi per 100 g, 14 allergeni in grassetto, QUID % e foglio L7160.",
        "product": "Biscotti Artigianali alle Mandorle e Miele (250 g e)",
        "table_title": "Dichiarazione nutrizionale / 100 g",
        "rows": [
            ("Energia", "1815 kJ / 434 kcal"),
            ("Grassi", "19,3 g"),
            ("  di cui acidi grassi saturi", "2,4 g"),
            ("Carboidrati", "53,2 g"),
            ("  di cui zuccheri", "21,1 g"),
            ("Proteine", "9,4 g"),
            ("Sale (Sodio × 2,5)", "0,06 g"),
        ],
        "allergen_tag": "14 ALLERGENI + QUID %",
        "allergen_text": "FARINA DI GRANO (GLUTINE), MANDORLE (16,5%), UOVA",
        "ingredients": [
            ("Farina di GRANO tenero (GLUTINE)", 36.0, True),
            ("MANDORLE sgusciate (FRUTTA A GUSCIO)", 16.5, True),
            ("UOVA fresche intere", 15.0, True),
            ("Zucchero di canna", 13.5, False),
            ("Olio extravergine di oliva", 9.0, False),
            ("Miele millefiori e scorza d'arancia", 10.0, False),
        ],
        "sheet_title": "Foglio A4 Avery L7160 · 21 etichette",
        "sheet_spec": "63,5 × 38,1 mm · Griglia 3 × 7 · PDF 300 DPI · Caratteri ≥ 1,2 mm",
        "statute_note": "Reg. UE 1169/2011 · D.Lgs. 231/2017 · ICQRF · Art. 22 QUID",
    },
    {
        "locale": "sv",
        "slug": "naringsdeklaration-etikett-generator",
        "country": "SVERIGE · LIVSMEDELSVERKET · EU 1169/2011",
        "accent": (3, 105, 161),      # Swedish fjord blue
        "tint": (242, 248, 253),
        "panel": (232, 243, 252),
        "title": "Näringsdeklaration Etikett Generator",
        "subtitle": "Big-7 näringsvärde per 100 g, 14 fetmarkerade allergener & A4 L7160.",
        "product": "Hantverks-Knäckebröd med Råg & Sesam (220 g e)",
        "table_title": "Näringsvärde per 100 g",
        "rows": [
            ("Energi", "1694 kJ / 405 kcal"),
            ("Fett", "16,5 g"),
            ("  varav mättat fett", "1,7 g"),
            ("Kolhydrat", "48,6 g"),
            ("  varav sockerarter", "1,6 g"),
            ("Protein", "12,6 g"),
            ("Salt (Natrium × 2,5)", "1,22 g"),
        ],
        "allergen_tag": "14 ALLERGENER FETMARKERADE",
        "allergen_text": "RÅGMJÖL (GLUTEN), FULLKORNSVETE, SESAMFRÖN",
        "ingredients": [
            ("RÅGMJÖL grovt (GLUTEN)", 49.4, True),
            ("FullkornsVETEMJÖL (GLUTEN)", 24.7, True),
            ("SESAMFRÖN hela", 9.1, True),
            ("Solrosfrön rostade", 8.2, False),
            ("Kallpressad rapsolja", 5.8, False),
            ("Torrjäst och havssalt", 2.8, False),
        ],
        "sheet_title": "Avery L7160 A4-ark · 21 etiketter",
        "sheet_spec": "63,5 × 38,1 mm · 3 × 7 Rutnät · 300 DPI PDF · x-höjd ≥ 1,2 mm",
        "statute_note": "EU-förordning 1169/2011 · Livsmedelsverket · LIVSFS 2014:4",
    },
    {
        "locale": "nb",
        "slug": "naeringsinnhold-etikett-generator",
        "country": "NORGE · MATTILSYNET / EØS (EU 1169/2011)",
        "accent": (15, 118, 110),     # Norwegian spruce teal
        "tint": (242, 250, 249),
        "panel": (231, 245, 243),
        "title": "Næringsinnhold Etikettgenerator",
        "subtitle": "Matinformasjonsforskriften pr. 100 g, 14 allergener & Avery L7160 A4.",
        "product": "Grovt Havre- og Valnøttknekkebrød (240 g e)",
        "table_title": "Næringsinnhold pr. 100 g",
        "rows": [
            ("Energi", "1832 kJ / 438 kcal"),
            ("Fett", "21,7 g"),
            ("  hvorav mettede fettsyrer", "2,5 g"),
            ("Karbohydrater", "46,2 g"),
            ("  hvorav sukkerarter", "5,4 g"),
            ("Protein", "13,2 g"),
            ("Salt (Natrium × 2,5)", "1,04 g"),
        ],
        "allergen_tag": "14 ALLERGENER I FET SKRIFT",
        "allergen_text": "HAVREGRYN (GLUTEN), RUGMEL, VALNØTTER",
        "ingredients": [
            ("HAVREGRYN lettkokte (GLUTEN)", 38.5, True),
            ("Sammalt RUGMEL (GLUTEN)", 26.2, True),
            ("VALNØTTKJERNER (NØTTER)", 12.2, True),
            ("Gresskarkjerner", 10.5, False),
            ("Kaldpresset rapsolje", 6.3, False),
            ("Blomsterhonning og havsalt", 6.3, False),
        ],
        "sheet_title": "Avery L7160 A4-ark · 21 etiketter",
        "sheet_spec": "63,5 × 38,1 mm · 3 × 7 Rutenett · 300 DPI PDF · x-høyde ≥ 1,2 mm",
        "statute_note": "Matinformasjonsforskriften (FOR-2014-11-28-1497) · Mattilsynet (EØS)",
    },
    {
        "locale": "da",
        "slug": "naeringsdeklaration-etiket",
        "country": "DANMARK · FØDEVARESTYRELSEN · EU 1169/2011",
        "accent": (153, 27, 27),      # Danish royal red
        "tint": (253, 245, 245),
        "panel": (249, 236, 236),
        "title": "Næringsdeklaration & Etiket",
        "subtitle": "Big-7 pr. 100 g (kJ/kcal), 14 fede allergener & Avery L7160 A4-ark.",
        "product": "Håndbagt Rugknækbrød med Græskarkerner (230 g e)",
        "table_title": "Næringsindhold pr. 100 g",
        "rows": [
            ("Energi", "1795 kJ / 429 kcal"),
            ("Fedt", "19,1 g"),
            ("  heraf mættede fedtsyrer", "2,4 g"),
            ("Kulhydrat", "48,9 g"),
            ("  heraf sukkerarter", "1,5 g"),
            ("Protein", "13,8 g"),
            ("Salt (Natrium × 2,5)", "1,14 g"),
        ],
        "allergen_tag": "14 ALLERGENER MED FED",
        "allergen_text": "RUGMEL (GLUTEN), HAVREGRYN, SESAMFRØ",
        "ingredients": [
            ("FuldkornsRUGMEL (GLUTEN)", 44.4, True),
            ("HAVREGRYN grove (GLUTEN)", 27.0, True),
            ("Græskarkerner", 13.5, False),
            ("SESAMFRØ hvide", 7.7, True),
            ("Koldpresset rapsolie", 6.2, False),
            ("Havsalt", 1.2, False),
        ],
        "sheet_title": "Avery L7160 A4-ark · 21 etiketter",
        "sheet_spec": "63,5 × 38,1 mm · 3 × 7 Gitter · 300 DPI PDF · x-højde ≥ 1,2 mm",
        "statute_note": "EU-forordning 1169/2011 · Fødevarestyrelsen (FVST)",
    },
    {
        "locale": "fi",
        "slug": "ravintosisalto-pakkausmerkinta",
        "country": "SUOMI · RUOKAVIRASTO · FI / SV KAKSIKIELISYYS",
        "accent": (29, 78, 216),      # Finnish lake cobalt
        "tint": (243, 247, 254),
        "panel": (233, 240, 253),
        "title": "Ravintosisältö & Pakkausmerkintä",
        "subtitle": "EU 1169/2011 Big-7, 14 allergeenia, FI/SV kaksikielisyys & Avery L7160.",
        "product": "Kaurapähkinä-Granola & Mustikka / Havrenötgranola",
        "table_title": "Ravintosisältö / Näringsvärde 100 g",
        "rows": [
            ("Energia / Energi", "1786 kJ / 427 kcal"),
            ("Rasva / Fett", "21,3 g"),
            ("  josta tyydyttynyttä / mättat", "2,1 g"),
            ("Hiilihydraatit / Kolhydrat", "47,6 g"),
            ("  joista sokereita / sockerarter", "13,2 g"),
            ("Proteiini / Protein", "11,2 g"),
            ("Suola / Salt (Na × 2,5)", "0,60 g"),
        ],
        "allergen_tag": "14 ALLERGEENIA · FI + SV",
        "allergen_text": "KAURA/HAVRE (GLUTEENI), HASSELPÄHKINÄ/HASSELNÖT",
        "ingredients": [
            ("KAURAhiutale / HAVREgryn (GLUTEENI)", 49.0, True),
            ("Kukkahunaja / Blomsterhonung", 14.2, False),
            ("HASSELPÄHKINÄ / HASSELNÖT", 12.5, True),
            ("Kurpitsansiemen / Pumpakärna", 8.9, False),
            ("Mustikka / Blåbär", 8.3, False),
            ("Rypsiöljy ja merisuola / Rapsolja, havssalt", 7.1, False),
        ],
        "sheet_title": "Avery L7160 A4-arkki · 21 tarraa (FI/SV)",
        "sheet_spec": "63,5 × 38,1 mm · 3 × 7 Ruudukko · 300 DPI PDF · Kirjasin ≥ 1,2 mm",
        "statute_note": "EU 1169/2011 · Ruokavirasto · MMMa 834/2014 (FI + SV)",
    },
]


def draw_brand_mark(draw: ImageDraw.ImageDraw, x: int, y: int, accent: tuple[int, int, int]):
    draw.rounded_rectangle([x, y, x + 40, y + 40], radius=9, fill=WHITE, outline=INK, width=2)
    draw.rectangle([x + 8, y + 8, x + 32, y + 16], fill=accent)
    draw.line([x + 8, y + 23, x + 32, y + 23], fill=INK, width=3)
    draw.line([x + 8, y + 31, x + 25, y + 31], fill=accent, width=3)


def generate_og_png(spec: dict) -> Path:
    img = Image.new("RGB", (1200, 630), spec["tint"])
    draw = ImageDraw.Draw(img)
    accent = spec["accent"]

    # Top accent bar + right panel
    draw.rectangle([0, 0, 1200, 14], fill=accent)
    draw.rectangle([670, 14, 1200, 630], fill=spec["panel"])
    draw.line([670, 14, 670, 630], fill=BORDER, width=2)

    # Brand header
    draw_brand_mark(draw, 52, 46, accent)
    draw_bold_text(draw, (106, 51), "LabelShelf", font(26), INK)
    draw.text((262, 57), "labelshelf.org", font=font(18), fill=MUTED)

    # Country regulatory badge
    badge = spec["country"]
    bw = min(585, max(260, int(len(badge) * 10.8) + 34))
    draw.rounded_rectangle([52, 118, 52 + bw, 156], radius=18, fill=WHITE, outline=accent, width=2)
    draw_bold_text(draw, (68, 127), badge, font(16), accent)

    # Title
    y = 186
    for line in textwrap.wrap(spec["title"], width=23)[:3]:
        draw_bold_text(draw, (52, y), line, font(42), INK)
        y += 54

    # Subtitle
    y += 14
    for line in textwrap.wrap(spec["subtitle"], width=41)[:3]:
        draw.text((52, y), line, font=font(22), fill=MUTED)
        y += 32

    # Product pill
    draw.rounded_rectangle([52, 456, 632, 516], radius=12, fill=WHITE, outline=BORDER, width=2)
    draw_bold_text(draw, (68, 475), spec["product"], font(16 if len(spec["product"]) > 44 else 18), INK)

    # Bottom URL strip
    draw.line([52, 548, 632, 548], fill=BORDER, width=2)
    draw.text(
        (52, 566),
        f"labelshelf.org/{spec['locale']}/{spec['slug']} · 300 DPI",
        font=font(16),
        fill=MUTED,
    )

    # Right side: Authentic native Big-7 Nutrition Box
    x0, y0, x1, y1 = 716, 52, 1152, 580
    draw.rounded_rectangle([x0, y0, x1, y1], radius=10, fill=WHITE, outline=INK, width=3)
    draw.rectangle([x0 + 14, y0 + 14, x1 - 14, y0 + 62], fill=accent)
    draw_bold_text(draw, (x0 + 26, y0 + 26), spec["table_title"], font(19), WHITE)

    ry = y0 + 78
    f_row = font(16)
    for k, v in spec["rows"]:
        is_indent = k.startswith("  ")
        draw.text((x0 + 22, ry), k, font=f_row, fill=MUTED if is_indent else INK)
        draw_bold_text(draw, (x1 - 172, ry), v, f_row, INK)
        draw.line([x0 + 16, ry + 32, x1 - 16, ry + 32], fill=BORDER, width=1)
        ry += 44

    # Bold allergen footer inside card
    draw.rounded_rectangle([x0 + 16, y1 - 102, x1 - 16, y1 - 18], radius=8, fill=spec["tint"], outline=accent, width=2)
    draw_bold_text(draw, (x0 + 26, y1 - 92), spec["allergen_tag"], font(13), accent)
    ay = y1 - 68
    for line in textwrap.wrap(spec["allergen_text"], width=34)[:2]:
        draw_bold_text(draw, (x0 + 26, ay), line, font(15), INK)
        ay += 21

    out_path = OG_EU_DIR / f"{spec['locale']}-{spec['slug']}.png"
    img.save(out_path, "PNG", optimize=True)
    return out_path


def generate_label_webp(spec: dict, out_dir: Path) -> Path:
    img = Image.new("RGB", (1200, 750), spec["tint"])
    draw = ImageDraw.Draw(img)
    accent = spec["accent"]

    # Header bar
    draw.rectangle([0, 0, 1200, 16], fill=accent)
    draw_brand_mark(draw, 48, 42, accent)
    draw_bold_text(draw, (102, 48), "LabelShelf · 300 DPI Specimen", font(22), INK)
    draw_bold_text(draw, (700, 50), spec["country"], font(17), accent)

    # Left: Large Big-7 compliance label specimen
    x0, y0, x1, y1 = 48, 114, 650, 698
    draw.rounded_rectangle([x0, y0, x1, y1], radius=12, fill=WHITE, outline=INK, width=4)
    draw.rectangle([x0 + 18, y0 + 18, x1 - 18, y0 + 80], fill=INK)
    draw_bold_text(draw, (x0 + 34, y0 + 34), spec["table_title"], font(24), WHITE)

    ry = y0 + 98
    for idx, (k, v) in enumerate(spec["rows"]):
        if idx % 2 == 0:
            draw.rectangle([x0 + 18, ry - 4, x1 - 18, ry + 39], fill=spec["tint"])
        is_indent = k.startswith("  ")
        draw.text((x0 + 30, ry + 5), k, font=font(19), fill=MUTED if is_indent else INK)
        draw_bold_text(draw, (x1 - 216, ry + 5), v, font(19), INK)
        draw.line([x0 + 18, ry + 41, x1 - 18, ry + 41], fill=BORDER, width=2)
        ry += 53

    # Allergen highlight block inside label
    draw.rounded_rectangle([x0 + 18, y1 - 96, x1 - 18, y1 - 18], radius=8, fill=spec["panel"], outline=accent, width=2)
    draw_bold_text(draw, (x0 + 30, y1 - 86), spec["allergen_tag"], font(14), accent)
    draw_bold_text(draw, (x0 + 30, y1 - 56), spec["allergen_text"], font(15 if len(spec["allergen_text"]) > 46 else 17), INK)

    # Right column: Product metadata & statutory compliance card
    rx0, rx1 = 690, 1152
    draw.rounded_rectangle([rx0, 114, rx1, 355], radius=14, fill=WHITE, outline=BORDER, width=2)
    draw_bold_text(draw, (rx0 + 24, 138), "PRODUCT PRESET", font(14), accent)
    py = 172
    for line in textwrap.wrap(spec["product"], width=28)[:2]:
        draw_bold_text(draw, (rx0 + 24, py), line, font(24), INK)
        py += 34
    draw.line([rx0 + 24, 260, rx1 - 24, 260], fill=BORDER, width=2)
    draw.text((rx0 + 24, 280), "Format: EU LMIV Big-7 · Per 100 g", font=font(18), fill=MUTED)
    draw.text((rx0 + 24, 312), "Salt Rule: Sodium (mg) × 2.5 ÷ 1000", font=font(18), fill=MUTED)

    # Dark statutory box
    draw.rounded_rectangle([rx0, 382, rx1, 698], radius=14, fill=INK)
    draw_bold_text(draw, (rx0 + 24, 410), "STATUTORY VERIFICATION", font(15), (252, 211, 77))
    sy = 448
    for line in textwrap.wrap(spec["statute_note"], width=32)[:3]:
        draw_bold_text(draw, (rx0 + 24, sy), line, font(21), WHITE)
        sy += 32

    checks = [
        "kJ + kcal dual energy line",
        "EU-14 Annex II bold emphasis",
        "Art. 13 >= 1.2 mm x-height print",
        "Avery L7160 A4 (21-up · 300 DPI)",
    ]
    cy = 556
    for ch in checks:
        draw.ellipse([rx0 + 26, cy + 6, rx0 + 38, cy + 18], fill=(74, 222, 128))
        draw.text((rx0 + 50, cy), ch, font=font(18), fill=(228, 224, 218))
        cy += 33

    out_path = out_dir / "label.webp"
    img.save(out_path, "WEBP", quality=90, method=6)
    return out_path


def generate_allergens_webp(spec: dict, out_dir: Path) -> Path:
    img = Image.new("RGB", (1200, 750), WHITE)
    draw = ImageDraw.Draw(img)
    accent = spec["accent"]

    # Left tinted rail
    draw.rectangle([0, 0, 1200, 16], fill=accent)
    draw.rectangle([0, 16, 1200, 126], fill=spec["tint"])
    draw.line([0, 126, 1200, 126], fill=BORDER, width=2)

    draw_brand_mark(draw, 48, 44, accent)
    draw_bold_text(draw, (104, 42), f"{spec['allergen_tag']} · QUID %", font(24), accent)
    draw.text((104, 78), spec["product"], font=font(19), fill=MUTED)

    # Descending weight ingredient bars
    y = 160
    bar_x0 = 48
    bar_max_w = 640
    for idx, (name, pct, is_allergen) in enumerate(spec["ingredients"]):
        card_fill = spec["panel"] if is_allergen else (249, 248, 246)
        card_outline = accent if is_allergen else BORDER
        draw.rounded_rectangle([bar_x0, y, bar_x0 + 730, y + 72], radius=10, fill=card_fill, outline=card_outline, width=2)

        # Rank pill
        draw.rounded_rectangle([bar_x0 + 14, y + 18, bar_x0 + 54, y + 54], radius=8, fill=accent if is_allergen else INK)
        draw_bold_text(draw, (bar_x0 + 25, y + 25), f"{idx + 1}", font(18), WHITE)

        # Name + bar
        if is_allergen:
            draw_bold_text(draw, (bar_x0 + 72, y + 12), name[:42], font(19), INK)
        else:
            draw.text((bar_x0 + 72, y + 12), name[:42], font=font(19), fill=MUTED)

        # Progress bar
        bw = max(24, int((pct / 55.0) * (bar_max_w - 180)))
        draw.rounded_rectangle([bar_x0 + 72, y + 46, bar_x0 + 72 + bw, y + 58], radius=5, fill=accent if is_allergen else (168, 162, 158))

        # Percentage + allergen badge
        draw_bold_text(draw, (bar_x0 + 632, y + 22), f"{pct:.1f}%", font(20), accent if is_allergen else INK)
        y += 86

    # Right column: Live Ingredient Statement Preview & Allergen Audit
    rx0, rx1 = 812, 1152
    draw.rounded_rectangle([rx0, 160, rx1, 456], radius=14, fill=INK)
    draw_bold_text(draw, (rx0 + 22, 186), "EU-14 ANNEX II AUDIT", font(15), (252, 211, 77))
    draw.line([rx0 + 22, 218, rx1 - 22, 218], fill=(70, 66, 62), width=2)

    ay = 238
    for line in textwrap.wrap(spec["allergen_text"], width=23)[:4]:
        draw_bold_text(draw, (rx0 + 22, ay), line, font(21), WHITE)
        ay += 32

    draw.rounded_rectangle([rx0 + 22, 376, rx1 - 22, 432], radius=8, fill=accent)
    draw_bold_text(draw, (rx0 + 36, 392), "AUTO-SORTED BY WEIGHT", font(16), WHITE)

    draw.rounded_rectangle([rx0, 480, rx1, 676], radius=14, fill=spec["tint"], outline=accent, width=2)
    draw_bold_text(draw, (rx0 + 22, 502), spec["country"], font(14), accent)
    sy = 536
    for line in textwrap.wrap(spec["statute_note"], width=28)[:4]:
        draw.text((rx0 + 22, sy), line, font=font(17), fill=INK)
        sy += 27

    out_path = out_dir / "allergens.webp"
    img.save(out_path, "WEBP", quality=90, method=6)
    return out_path


def generate_sheet_webp(spec: dict, out_dir: Path) -> Path:
    img = Image.new("RGB", (1200, 750), spec["panel"])
    draw = ImageDraw.Draw(img)
    accent = spec["accent"]

    draw.rectangle([0, 0, 1200, 16], fill=accent)

    # Left panel: A4 Avery L7160 (3x7 = 21-up) visual blueprint
    px0, py0, px1, py1 = 56, 52, 558, 706
    draw.rounded_rectangle([px0, py0, px1, py1], radius=8, fill=WHITE, outline=INK, width=3)
    draw.text((px0 + 18, py0 + 12), "ISO A4 (210 × 297 mm) · Avery L7160 · 21-Up", font=font(15), fill=MUTED)

    cols, rows = 3, 7
    gx0, gy0, gx1, gy1 = px0 + 24, py0 + 44, px1 - 24, py1 - 24
    gap_x, gap_y = 10, 8
    cw = (gx1 - gx0 - (cols - 1) * gap_x) / cols
    ch = (gy1 - gy0 - (rows - 1) * gap_y) / rows

    for r in range(rows):
        for c in range(cols):
            cx0 = int(gx0 + c * (cw + gap_x))
            cy0 = int(gy0 + r * (ch + gap_y))
            cx1 = int(cx0 + cw)
            cy1 = int(cy0 + ch)
            draw.rounded_rectangle([cx0, cy0, cx1, cy1], radius=4, fill=spec["tint"], outline=INK, width=1)
            # Mini header bar + 3 macro lines inside each sticker cell
            draw.rectangle([cx0 + 5, cy0 + 5, cx1 - 5, cy0 + 15], fill=accent)
            draw.line([cx0 + 6, cy0 + 25, cx1 - 12, cy0 + 25], fill=INK, width=2)
            draw.line([cx0 + 6, cy0 + 36, cx1 - 22, cy0 + 36], fill=MUTED, width=2)
            draw.line([cx0 + 6, cy0 + 47, cx1 - 16, cy0 + 47], fill=MUTED, width=2)
            draw.line([cx0 + 6, cy0 + 58, cx1 - 28, cy0 + 58], fill=accent, width=2)

    # Right side: Sheet Specs & Print Calibration Guide
    rx0, rx1 = 602, 1148
    draw_brand_mark(draw, rx0, 56, accent)
    draw_bold_text(draw, (rx0 + 54, 62), "LabelShelf · 300 DPI Imposition", font(22), INK)

    draw.rounded_rectangle([rx0, 126, rx1, 290], radius=14, fill=WHITE, outline=accent, width=2)
    draw_bold_text(draw, (rx0 + 24, 146), spec["country"], font(15), accent)
    ty = 176
    for line in textwrap.wrap(spec["sheet_title"], width=34)[:2]:
        draw_bold_text(draw, (rx0 + 24, ty), line, font(24), INK)
        ty += 32
    draw.text((rx0 + 24, 248), spec["sheet_spec"], font=font(14), fill=MUTED)

    # Technical spec cards (2x2)
    metrics = [
        ("PAPER SIZE", "ISO A4 (210 × 297 mm)"),
        ("LABEL CELL", "63.5 × 38.1 mm (21-Up)"),
        ("PRINT DPI", "300 DPI Vector PDF + SVG"),
        ("PRINT SCALE", "100% Actual Size (No Fit)"),
    ]
    for i, (mk, mv) in enumerate(metrics):
        col = i % 2
        row = i // 2
        mx0 = rx0 + col * 278
        my0 = 314 + row * 110
        draw.rounded_rectangle([mx0, my0, mx0 + 266, my0 + 96], radius=12, fill=WHITE, outline=BORDER, width=2)
        draw_bold_text(draw, (mx0 + 16, my0 + 16), mk, font(13), accent)
        draw_bold_text(draw, (mx0 + 16, my0 + 44), mv, font(17), INK)

    # Bottom calibration banner
    draw.rounded_rectangle([rx0, 546, rx1, 706], radius=14, fill=INK)
    draw_bold_text(draw, (rx0 + 24, 570), spec["product"], font(17 if len(spec["product"]) > 40 else 19), WHITE)
    draw.text((rx0 + 24, 608), spec["statute_note"], font=font(14 if len(spec["statute_note"]) > 52 else 16), fill=(252, 211, 77))
    draw.text(
        (rx0 + 24, 648),
        f"labelshelf.org/{spec['locale']}/{spec['slug']}",
        font=font(16),
        fill=(214, 211, 209),
    )

    out_path = out_dir / "sheet.webp"
    img.save(out_path, "WEBP", quality=90, method=6)
    return out_path


def main():
    generated: list[Path] = []
    for spec in EU_SPECS:
        og_path = generate_og_png(spec)
        generated.append(og_path)

        out_dir = IMG_EU_DIR / f"{spec['locale']}-{spec['slug']}"
        out_dir.mkdir(parents=True, exist_ok=True)
        generated.append(generate_label_webp(spec, out_dir))
        generated.append(generate_allergens_webp(spec, out_dir))
        generated.append(generate_sheet_webp(spec, out_dir))

    # Verify count, dimensions, and 40/40 unique SHA-256 hashes
    if len(generated) != 40:
        raise SystemExit(f"Expected 40 files, got {len(generated)}")

    hashes: dict[str, Path] = {}
    for path in generated:
        with Image.open(path) as im:
            expected_size = (1200, 630) if path.suffix == ".png" else (1200, 750)
            if im.size != expected_size:
                raise SystemExit(f"WRONG SIZE for {path}: got {im.size}, expected {expected_size}")
        digest = hashlib.sha256(path.read_bytes()).hexdigest()
        if digest in hashes:
            raise SystemExit(f"DUPLICATE SHA-256: {path} matches {hashes[digest]}")
        hashes[digest] = path

    print(f"SUCCESS: Generated {len(generated)}/40 unique EU & Nordic assets — 40/40 unique SHA-256 hashes verified.")
    for p in generated[:10]:
        h = hashlib.sha256(p.read_bytes()).hexdigest()[:16]
        print(f"  {p.relative_to(ROOT)} -> {h}...")


if __name__ == "__main__":
    main()

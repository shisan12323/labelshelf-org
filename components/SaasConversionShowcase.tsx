"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Play, ShieldCheck, Star, X } from "lucide-react";

const CRO_LOCALE_TEXT: Record<
  string,
  {
    guarantee: string;
    guaranteeSub: string;
    pressReady: string;
    pressSub: string;
    oneTime: string;
    oneTimeSub: string;
    demoPill: string;
    draftToUnlock: string;
    tryAbove: string;
    seePacks: string;
    whySwitch: string;
    saveYear: string;
    compareTitle: string;
    feedbackLead: string;
    feedbackSub: string;
  }
> = {
  de: {
    guarantee: "7-Tage-Garantie",
    guaranteeSub: "100 % Geld-zurück-Schutz",
    pressReady: "300 DPI Druckqualität",
    pressSub: "Avery L7160, A-One & Vektor-SVG",
    oneTime: "Einmalig ab $19",
    oneTimeSub: "15 Exporte · Ohne Abo",
    demoPill: "Live-Produktdemo (Ohne Anmeldung)",
    draftToUnlock: "Gratis Entwurf → $19 Vollversion",
    tryAbove: "Studio oben gratis testen oder dauerhafte Einmal-Credits sichern:",
    seePacks: "Einmal-Pakete ab $19 ansehen",
    whySwitch: "Warum Teams auf Einmalzahlung umsteigen",
    saveYear: "$350–$680/Jahr sparen",
    compareTitle: "LabelShelf Einmalzahlung vs. Monatliche Etiketten-Abos",
    feedbackLead: "Verifiziertes Nutzer-Feedback",
    feedbackSub: "Bewerten Sie Ihre Exportgenauigkeit direkt nach dem Test (keine erfundenen Bewertungen).",
  },
  fr: {
    guarantee: "Garantie 7 jours",
    guaranteeSub: "Satisfait ou remboursé à 100 %",
    pressReady: "300 DPI Prêt à imprimer",
    pressSub: "Avery L7160, A-One & SVG vectoriel",
    oneTime: "Achat unique dès 19 $",
    oneTimeSub: "15 exports · Sans abonnement",
    demoPill: "Démo produit en direct (Sans inscription)",
    draftToUnlock: "Brouillon gratuit → 19 $ sans filigrane",
    tryAbove: "Testez l'atelier ci-dessus gratuitement ou achetez des crédits permanents :",
    seePacks: "Voir les packs uniques dès 19 $",
    whySwitch: "Pourquoi les marques choisissent l'achat unique",
    saveYear: "Économisez 350–680 $/an",
    compareTitle: "LabelShelf Achat Unique vs Logiciels sur Abonnement",
    feedbackLead: "Avis vérifiés transparents",
    feedbackSub: "Notez la précision de votre export après essai (zéro avis fabriqué).",
  },
  it: {
    guarantee: "Garanzia 7 giorni",
    guaranteeSub: "Rimborso 100% garantito",
    pressReady: "300 DPI Pronto per la stampa",
    pressSub: "Avery L7160, A-One & SVG vettoriale",
    oneTime: "Una tantum da $19",
    oneTimeSub: "15 esportazioni · Nessun abbonamento",
    demoPill: "Demo dal vivo (Senza registrazione)",
    draftToUnlock: "Bozza gratis → $19 senza filigrana",
    tryAbove: "Prova lo studio qui sopra gratis oppure acquista crediti permanenti:",
    seePacks: "Vedi pacchetti da $19",
    whySwitch: "Perché i produttori scelgono l'acquisto una tantum",
    saveYear: "Risparmia $350–$680/anno",
    compareTitle: "LabelShelf Una Tantum vs Abbonamenti Mensili",
    feedbackLead: "Feedback verificato e trasparente",
    feedbackSub: "Valuta la precisione del tuo export dopo la prova (zero recensioni finte).",
  },
  es: {
    guarantee: "Garantía 7 días",
    guaranteeSub: "Devolución 100 % garantizada",
    pressReady: "300 DPI Listo para imprimir",
    pressSub: "Avery L7160, A-One y SVG vectorial",
    oneTime: "Pago único desde $19",
    oneTimeSub: "15 exportaciones · Sin suscripción",
    demoPill: "Demo en vivo (Sin registro)",
    draftToUnlock: "Borrador gratis → $19 limpio",
    tryAbove: "Prueba el estudio gratis arriba o compra créditos permanentes:",
    seePacks: "Ver paquetes desde $19",
    whySwitch: "Por qué los equipos eligen pago único",
    saveYear: "Ahorra $350–$680/año",
    compareTitle: "LabelShelf Pago Único vs Suscripciones Mensuales",
    feedbackLead: "Opiniones verificadas transparentes",
    feedbackSub: "Valora tu exportación tras probar el estudio (cero reseñas falsas).",
  },
  nl: {
    guarantee: "7 dagen garantie",
    guaranteeSub: "100% geld-terug-garantie",
    pressReady: "300 DPI Drukklaar",
    pressSub: "Avery L7160, A-One & Vector SVG",
    oneTime: "Eenmalig vanaf $19",
    oneTimeSub: "15 exports · Geen abonnement",
    demoPill: "Live productdemo (Geen account nodig)",
    draftToUnlock: "Gratis proef → $19 zonder watermerk",
    tryAbove: "Test de studio hierboven gratis of koop blijvende eenmalige credits:",
    seePacks: "Bekijk pakketten vanaf $19",
    whySwitch: "Waarom merken kiezen voor eenmalige aankoop",
    saveYear: "Bespaar $350–$680/jaar",
    compareTitle: "LabelShelf Eenmalig vs Maandelijkse Label-SaaS",
    feedbackLead: "Eerlijke geverifieerde feedback",
    feedbackSub: "Beoordeel uw exportnauwkeurigheid na testen (geen verzonnen reviews).",
  },
  pl: {
    guarantee: "Gwarancja 7 dni",
    guaranteeSub: "100% zwrotu środków",
    pressReady: "300 DPI Gotowe do druku",
    pressSub: "Avery L7160, A-One i wektor SVG",
    oneTime: "Jednorazowo od $19",
    oneTimeSub: "15 eksportów · Bez abonamentu",
    demoPill: "Demo na żywo (Bez rejestracji)",
    draftToUnlock: "Darmowy szkic → $19 bez znaku wodnego",
    tryAbove: "Przetestuj generator powyżej za darmo lub kup stałe kredyty:",
    seePacks: "Zobacz pakiety od $19",
    whySwitch: "Dlaczego zespoły wybierają płatność jednorazową",
    saveYear: "Oszczędź $350–$680/rok",
    compareTitle: "LabelShelf Płatność Jednorazowa vs Abonament SaaS",
    feedbackLead: "Zweryfikowane opinie użytkowników",
    feedbackSub: "Oceń dokładność eksportu po teście (zero fałszywych opinii).",
  },
  sv: {
    guarantee: "7 dagars garanti",
    guaranteeSub: "100 % pengarna-tillbaka-garanti",
    pressReady: "300 DPI Tryckfärdig",
    pressSub: "Avery L7160, A-One & Vektor-SVG",
    oneTime: "Engångsköp från $19",
    oneTimeSub: "15 exporter · Inget abonnemang",
    demoPill: "Live-demo (Ingen registrering)",
    draftToUnlock: "Gratis utkast → $19 utan vattenstämpel",
    tryAbove: "Testa studion gratis ovan eller köp permanenta engångskrediter:",
    seePacks: "Se engångspaket från $19",
    whySwitch: "Därför väljer team engångsbetalning",
    saveYear: "Spara $350–$680/år",
    compareTitle: "LabelShelf Engångsköp vs Månadsabonnemang",
    feedbackLead: "Verifierad användarfeedback",
    feedbackSub: "Betygsätt din export efter test (inga påhittade omdömen).",
  },
  nb: {
    guarantee: "7 dagers garanti",
    guaranteeSub: "100 % pengene-tilbake-garanti",
    pressReady: "300 DPI Trykkeklar",
    pressSub: "Avery L7160, A-One & Vektor-SVG",
    oneTime: "Engangskjøp fra $19",
    oneTimeSub: "15 eksporter · Uten abonnement",
    demoPill: "Live produktdemo (Uten innlogging)",
    draftToUnlock: "Gratis utkast → $19 uten vannmerke",
    tryAbove: "Prøv studioet gratis over eller kjøp varige engangskreditter:",
    seePacks: "Se engangspakker fra $19",
    whySwitch: "Hvorfor bedrifter velger engangskjøp",
    saveYear: "Spar $350–$680/år",
    compareTitle: "LabelShelf Engangskjøp vs Månedlige Abonnement",
    feedbackLead: "Verifisert tilbakemelding",
    feedbackSub: "Vurder eksporten etter prøving (ingen oppdiktede anmeldelser).",
  },
  da: {
    guarantee: "7 dages garanti",
    guaranteeSub: "100 % tilfredshedsgaranti",
    pressReady: "300 DPI Trykklar",
    pressSub: "Avery L7160, A-One & Vektor-SVG",
    oneTime: "Engangskøb fra $19",
    oneTimeSub: "15 eksporter · Intet abonnement",
    demoPill: "Live demo (Ingen oprettelse)",
    draftToUnlock: "Gratis udkast → $19 uden vandmærke",
    tryAbove: "Prøv studiet gratis ovenfor eller køb varige engangskreditter:",
    seePacks: "Se pakker fra $19",
    whySwitch: "Derfor skifter teams til engangskøb",
    saveYear: "Spar $350–$680/år",
    compareTitle: "LabelShelf Engangskøb vs Månedlig Etiket-SaaS",
    feedbackLead: "Gennemsigtig verificeret feedback",
    feedbackSub: "Bedøm din eksport efter test (nul falske anmeldelser).",
  },
  fi: {
    guarantee: "7 päivän takuu",
    guaranteeSub: "100 % rahat takaisin -takuu",
    pressReady: "300 DPI Painovalmis",
    pressSub: "Avery L7160, A-One & Vektori-SVG",
    oneTime: "Kertamaksu alk. $19",
    oneTimeSub: "15 vientiä · Ei tilausta",
    demoPill: "Live-demo (Ei rekisteröitymistä)",
    draftToUnlock: "Ilmainen vedos → $19 ilman vesileimaa",
    tryAbove: "Testaa studiota ilmaiseksi yllä tai hanki pysyvät krediitit:",
    seePacks: "Katso paketit alk. $19",
    whySwitch: "Miksi tiimit valitsevat kertamaksun",
    saveYear: "Säästä $350–$680/vuosi",
    compareTitle: "LabelShelf Kertamaksu vs Kuukausitilaus-SaaS",
    feedbackLead: "Läpinäkyvä varmennettu palaute",
    feedbackSub: "Arvioi viennin tarkkuus testin jälkeen (ei keksittyjä arvioita).",
  },
  ja: {
    guarantee: "7日間返金保証",
    guaranteeSub: "100% 返金対応",
    pressReady: "300 DPI 印刷対応",
    pressSub: "A-One・Avery L7160・ベクターSVG",
    oneTime: "買い切り $19〜",
    oneTimeSub: "15出力・月額課金なし",
    demoPill: "ライブデモ（登録不要）",
    draftToUnlock: "無料下書き → $19 透かしなし出力",
    tryAbove: "上のスタジオで無料計算、または無期限クレジットパックを購入：",
    seePacks: "$19 買い切りパックを見る",
    whySwitch: "月額SaaSから買い切りへ乗り換える理由",
    saveYear: "年間 $350〜$680 節約",
    compareTitle: "LabelShelf 買い切りパック vs 月額ラベル作成ソフト",
    feedbackLead: "透明な実ユーザー評価",
    feedbackSub: "出力精度を試した後に評価できます（架空の口コミは掲載しません）。",
  },
  pt: {
    guarantee: "Garantia de 7 dias",
    guaranteeSub: "Reembolso 100 % garantido",
    pressReady: "300 DPI Pronto para Impressão",
    pressSub: "Avery L7160, A-One & SVG Vetorial",
    oneTime: "Pagamento único desde $19",
    oneTimeSub: "15 exportações · Sem assinatura",
    demoPill: "Demo ao vivo (Sem cadastro)",
    draftToUnlock: "Rascunho grátis → $19 sem marca d'água",
    tryAbove: "Teste o estúdio grátis acima ou compre créditos permanentes:",
    seePacks: "Ver pacotes desde $19",
    whySwitch: "Por que marcas escolhem pagamento único",
    saveYear: "Economize $350–$680/ano",
    compareTitle: "LabelShelf Pagamento Único vs Assinaturas Mensais",
    feedbackLead: "Avaliações transparentes verificadas",
    feedbackSub: "Avalie a precisão da sua exportação após testar (zero avaliações falsas).",
  },
};

export function SaasConversionShowcase({
  category = "food",
  locale = "en",
  standardBadge,
}: {
  category?: string;
  locale?: string;
  standardBadge?: string;
} = {}) {
  const t = CRO_LOCALE_TEXT[locale];
  const primarySpecTitle =
    standardBadge ||
    (category === "compliance"
      ? "ISO / EU / OSHA Vector Compliance"
      : category === "candle"
        ? "ASTM F2417 · EU CLP 1272/2008"
        : category === "cosmetics"
          ? "EU 1223/2009 · US MoCRA INCI"
          : category === "garment"
            ? "ISO 3758:2023 · FTC Care"
            : "USDA · BLS 4.0 · MEXT");
  const primarySpecSub =
    category === "food"
      ? "Verified Official Datasets"
      : "Statutory Vector Print Templates";
  const [ratingStats, setRatingStats] = useState<{ count: number; average: number; showBadge: boolean } | null>(null);
  const [selectedStar, setSelectedStar] = useState(0);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    void fetch("/api/feedback", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { count?: number; average?: number; showBadge?: boolean } | null) => {
        if (d && typeof d.count === "number") {
          setRatingStats({ count: d.count, average: Number(d.average || 0), showBadge: Boolean(d.showBadge) });
        }
      })
      .catch(() => undefined);
  }, []);

  const submitRating = async () => {
    if (selectedStar < 1) return;
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating: selectedStar, comment, pagePath: window.location.pathname }),
      });
      if (res.ok) {
        setSubmitted(true);
      }
    } catch {
      // Ignore network hiccup
    }
  };

  return (
    <section className="ls-cro-band" aria-label="Live product walkthrough and value comparison">
      <div className="ls-trust-strip">
        <div className="ls-trust-item">
          <ShieldCheck size={15} color="#b45309" aria-hidden="true" />
          <span><strong>{primarySpecTitle}</strong> — {primarySpecSub}</span>
        </div>
        <div className="ls-trust-item">
          <ShieldCheck size={15} color="#b45309" aria-hidden="true" />
          <span><strong>{t?.guarantee || "7-Day Guarantee"}</strong> — {t?.guaranteeSub || "100% Money-Back Protection"}</span>
        </div>
        <div className="ls-trust-item">
          <ShieldCheck size={15} color="#b45309" aria-hidden="true" />
          <span><strong>{t?.pressReady || "300 DPI Press-Ready"}</strong> — {t?.pressSub || "Avery, A-One & Vector SVG"}</span>
        </div>
        <div className="ls-trust-item">
          <ShieldCheck size={15} color="#b45309" aria-hidden="true" />
          <span><strong>{t?.oneTime || "One-Time From $19"}</strong> — {t?.oneTimeSub || "15 SKUs · Beats $59/mo Suites"}</span>
        </div>
      </div>

      <div className="ls-cro-grid">
        {/* Left: Real Recorded Looping Product Walkthrough */}
        <div className="ls-demo-card">
          <div className="ls-demo-head">
            <span className="beh-live-pill"><Play size={11} aria-hidden="true" /> {t?.demoPill || "Live Product Demo (No Signup Needed)"}</span>
            <span style={{ fontSize: 12, color: "#64748b", fontWeight: 600 }}>{t?.draftToUnlock || "Free Draft → $19 Clean Unlock"}</span>
          </div>
          <figure className="beh-demo-video-frame" style={{ margin: "10px 0 12px" }}>
            <img
              src="/demo/walkthrough.webp"
              alt="Live 3-Step Walkthrough · Configure Label Fields → Live Compliance Proof → 300 DPI Print"
              width={880}
              height={564}
              loading="lazy"
            />
            <figcaption className="beh-demo-caption">Live 3-Step Walkthrough · Configure Fields → Live Compliance Proof → 300 DPI Print</figcaption>
          </figure>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
            <span style={{ fontSize: 12.5, color: "#475569", fontWeight: 600 }}>
              {t?.tryAbove || "Try the live workbench above free, or grab permanent one-time credits:"}
            </span>
            <Link href="/pricing" className="beh-inline-cta">
              <span>{t?.seePacks || "See $19 One-Time Packs"}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right: One-Time Buyout vs. Monthly Competitor Comparison */}
        <div className="ls-compare-card">
          <div className="ls-demo-head">
            <span className="beh-save-pill">{t?.whySwitch || "Why Teams Switch to One-Time"}</span>
            <span style={{ fontSize: 12, color: "#047857", fontWeight: 800 }}>{t?.saveYear || "Save $350–$680/year"}</span>
          </div>
          <h3 style={{ margin: "8px 0 12px", fontSize: "1.12rem", fontWeight: 800 }}>
            {t?.compareTitle || "LabelShelf One-Time Buyout vs. Monthly Label SaaS"}
          </h3>
          <div className="ls-compare-table">
            <div className="ls-compare-row ls-compare-header">
              <span>Feature</span>
              <span>LabelShelf ($19 Once)</span>
              <span>Typical SaaS ($49–$149/mo)</span>
            </div>
            <div className="ls-compare-row">
              <span>Lowest Paid Entry</span>
              <span className="ls-ok"><Check size={14} aria-hidden="true" /> $19 once for 15 SKUs ($1.27/SKU)</span>
              <span className="ls-no"><X size={14} aria-hidden="true" /> $29 per recipe or $49+/month</span>
            </div>
            <div className="ls-compare-row">
              <span>Print Sheet Alignment</span>
              <span className="ls-ok"><Check size={14} aria-hidden="true" /> 300 DPI Avery & A-One + Vector SVG</span>
              <span className="ls-no"><X size={14} aria-hidden="true" /> Extra fee for vector & sheets</span>
            </div>
            <div className="ls-compare-row">
              <span>Global Regulations</span>
              <span className="ls-ok"><Check size={14} aria-hidden="true" /> US FDA, EU LMIV, UK, CA, AU, JP, FBA</span>
              <span className="ls-no"><X size={14} aria-hidden="true" /> Single-region food-only tool</span>
            </div>
            <div className="ls-compare-row">
              <span>Credit Expiry</span>
              <span className="ls-ok"><Check size={14} aria-hidden="true" /> Permanent — never expires</span>
              <span className="ls-no"><X size={14} aria-hidden="true" /> Lost when you cancel monthly</span>
            </div>
          </div>
        </div>
      </div>

      {/* Honest Verified Exporter Feedback Strip (Zero Fake Stars — Only Displays Score After Real Ratings) */}
      <div className="beh-rating-bar">
        <div className="beh-rating-info">
          <ShieldCheck size={16} color="#047857" aria-hidden="true" />
          {ratingStats?.showBadge ? (
            <span>
              <strong>{ratingStats.average} / 5.0</strong> from <strong>{ratingStats.count}</strong> verified user ratings · 7-Day 100% Refund Guarantee
            </span>
          ) : (
            <span>
              <strong>{t?.feedbackLead || "Transparent Verified Feedback"}</strong> — {t?.feedbackSub || "Rate your export accuracy after trying the studio (zero fabricated reviews)."}
            </span>
          )}
        </div>
        {submitted ? (
          <span className="beh-rating-thanks">✓ Thank you! Your verified rating has been recorded.</span>
        ) : (
          <div className="beh-rating-controls">
            <div className="beh-stars" role="radiogroup" aria-label="Rate your experience from 1 to 5 stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  aria-label={`Rate ${star} out of 5`}
                  className={`beh-star-btn ${selectedStar >= star ? "beh-star-on" : ""}`}
                  onClick={() => setSelectedStar(star)}
                >
                  <Star size={15} fill={selectedStar >= star ? "#f59e0b" : "none"} color={selectedStar >= star ? "#f59e0b" : "#94a3b8"} />
                </button>
              ))}
            </div>
            {selectedStar > 0 && (
              <>
                <input
                  type="text"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Optional 1-line note..."
                  className="beh-rating-input"
                  maxLength={180}
                />
                <button type="button" className="beh-rating-submit" onClick={() => void submitRating()}>
                  Submit
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

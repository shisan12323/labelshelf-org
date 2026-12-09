import { getD1, getRuntimeEnvVar } from "./d1";
import { adjustUserCredits, randomId } from "./auth";
import { CREDIT_PACKS, getCreditPack, type CreditPack } from "./credit-packs";

export { CREDIT_PACKS, getCreditPack, type CreditPack };

interface AnywayProductEntry {
  productId: string;
  pricingId: string;
}

export async function createAnywayCheckout(params: {
  userId: string;
  userEmail: string;
  pack: CreditPack;
  origin: string;
}): Promise<{ checkoutUrl?: string; orderId: string; mode: "anyway" | "manual_notice"; message?: string }> {
  const orderId = randomId("ord");
  const db = await getD1();

  if (db) {
    await db
      .prepare(
        "INSERT INTO orders (id, user_id, pack_id, credits, amount_cents, currency, status, provider) VALUES (?, ?, ?, ?, ?, 'USD', 'pending', 'anyway')"
      )
      .bind(orderId, params.userId, params.pack.id, params.pack.credits, params.pack.priceCents)
      .run();
  }

  const apiKey = await getRuntimeEnvVar("ANYWAY_API_KEY");
  const orgId = await getRuntimeEnvVar("ANYWAY_ORG_ID");
  const baseUrl =
    (await getRuntimeEnvVar("ANYWAY_MERCHANT_API_BASE_URL")) || "https://merchant-api-prod.anyway.sh";
  const productMapRaw = await getRuntimeEnvVar("ANYWAY_PRODUCT_MAP");

  let productEntry: AnywayProductEntry | undefined;
  if (productMapRaw) {
    try {
      const parsed = JSON.parse(productMapRaw) as Record<string, AnywayProductEntry>;
      productEntry = parsed[params.pack.id];
    } catch {
      productEntry = undefined;
    }
  }

  if (!apiKey || !orgId || !productEntry) {
    return {
      orderId,
      mode: "manual_notice",
      message:
        "Checkout gateway credentials are being finalized for this environment. Your free welcome credits are active for immediate 300 DPI exports.",
    };
  }

  const response = await fetch(`${baseUrl.replace(/\/+$/, "")}/v1/checkout/sessions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      "X-Organization-Id": orgId,
    },
    body: JSON.stringify({
      product_id: productEntry.productId,
      pricing_id: productEntry.pricingId,
      customer_email: params.userEmail,
      success_url: `${params.origin}/library?checkout=success&order=${orderId}`,
      cancel_url: `${params.origin}/pricing?checkout=cancelled`,
      metadata: {
        site: "labelshelf.org",
        order_id: orderId,
        user_id: params.userId,
        pack_id: params.pack.id,
        credits: String(params.pack.credits),
      },
    }),
  });

  if (!response.ok) {
    return {
      orderId,
      mode: "manual_notice",
      message: "Payment provider returned a temporary error. Please retry shortly or contact support@labelshelf.org.",
    };
  }

  const data = (await response.json()) as { url?: string; checkout_url?: string; id?: string };
  const checkoutUrl = data.url || data.checkout_url;

  if (db && data.id) {
    await db
      .prepare("UPDATE orders SET provider_session_id = ?, updated_at = datetime('now') WHERE id = ?")
      .bind(data.id, orderId)
      .run();
  }

  return { checkoutUrl, orderId, mode: "anyway" };
}

export async function fulfillOrderByWebhook(params: {
  orderId: string;
  userId: string;
  credits: number;
  providerSessionId?: string;
}): Promise<{ fulfilled: boolean; alreadyDone?: boolean }> {
  const db = await getD1();
  if (db) {
    const existing = await db
      .prepare("SELECT status FROM orders WHERE id = ?")
      .bind(params.orderId)
      .first<{ status: string }>();
    if (existing?.status === "paid") {
      return { fulfilled: false, alreadyDone: true };
    }
    await db
      .prepare("UPDATE orders SET status = 'paid', provider_session_id = COALESCE(?, provider_session_id), updated_at = datetime('now') WHERE id = ?")
      .bind(params.providerSessionId || null, params.orderId)
      .run();
  }
  await adjustUserCredits(params.userId, params.credits, "credit_pack_purchase", params.orderId);
  return { fulfilled: true };
}

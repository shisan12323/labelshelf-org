import { getD1, getRuntimeEnvVar } from "./d1";
import { adjustUserCredits, randomId } from "./auth";
import { CREDIT_PACKS, getCreditPack, type CreditPack } from "./credit-packs";
import {
  createAnywayCheckoutSessionOfficial,
  parseAnywayProductMap,
} from "./anyway-protocol";

export { CREDIT_PACKS, getCreditPack, type CreditPack };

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

  const apiKey =
    (await getRuntimeEnvVar("ANYWAY_API_KEY")) ||
    (await getRuntimeEnvVar("ANYWAY_MERCHANT_API_KEY"));
  const orgId = await getRuntimeEnvVar("ANYWAY_ORG_ID");
  const baseUrl =
    (await getRuntimeEnvVar("ANYWAY_MERCHANT_API_BASE_URL")) || "https://merchant-api-prod.anyway.sh";
  const productMapRaw = await getRuntimeEnvVar("ANYWAY_PRODUCT_MAP");
  const productEntry = parseAnywayProductMap(productMapRaw)[params.pack.id];

  if (!apiKey || !orgId || !productEntry?.productId) {
    return {
      orderId,
      mode: "manual_notice",
      message:
        "Checkout gateway credentials are being finalized for this environment. Your free welcome credits are active for immediate 300 DPI exports.",
    };
  }

  try {
    const session = await createAnywayCheckoutSessionOfficial({
      apiKey,
      merchantApiBaseUrl: baseUrl,
      productId: productEntry.productId,
      amountCents: params.pack.priceCents,
      currency: "USD",
      merchantReference: orderId,
      customerEmail: params.userEmail,
      successUrl: `${params.origin}/library?checkout=success&order=${orderId}`,
      cancelUrl: `${params.origin}/pricing?checkout=cancelled`,
      metadata: {
        site: "labelshelf.org",
        order_id: orderId,
        user_id: params.userId,
        pack_id: params.pack.id,
        credits: String(params.pack.credits),
      },
    });

    if (db && session.sessionId) {
      await db
        .prepare("UPDATE orders SET provider_session_id = ?, updated_at = datetime('now') WHERE id = ?")
        .bind(session.sessionId, orderId)
        .run();
    }

    return { checkoutUrl: session.checkoutUrl, orderId, mode: "anyway" };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Payment provider returned a temporary error.";
    return {
      orderId,
      mode: "manual_notice",
      message: `${msg} Please retry shortly or contact support@labelshelf.org.`,
    };
  }
}

export async function fulfillOrderByWebhook(params: {
  orderId: string;
  userId?: string;
  credits?: number;
  providerSessionId?: string;
}): Promise<{ fulfilled: boolean; alreadyDone?: boolean; notFound?: boolean }> {
  const db = await getD1();
  if (db) {
    const existing = await db
      .prepare("SELECT id, user_id, credits, status FROM orders WHERE id = ?")
      .bind(params.orderId)
      .first<{ id: string; user_id: string; credits: number; status: string }>();
    if (!existing) {
      if (!params.userId || !params.credits) {
        return { fulfilled: false, notFound: true };
      }
      await adjustUserCredits(params.userId, params.credits, "credit_pack_purchase", params.orderId);
      return { fulfilled: true };
    }
    if (existing.status === "paid") {
      return { fulfilled: false, alreadyDone: true };
    }
    const upd = await db
      .prepare("UPDATE orders SET status = 'paid', provider_session_id = COALESCE(?, provider_session_id), updated_at = datetime('now') WHERE id = ? AND status != 'paid'")
      .bind(params.providerSessionId || null, existing.id)
      .run();
    const changed = Number((upd as { meta?: { changes?: number } })?.meta?.changes ?? 0);
    if (changed === 0) {
      return { fulfilled: false, alreadyDone: true };
    }
    await adjustUserCredits(existing.user_id, existing.credits, "credit_pack_purchase", existing.id);
    return { fulfilled: true };
  }
  if (params.userId && params.credits) {
    await adjustUserCredits(params.userId, params.credits, "credit_pack_purchase", params.orderId);
    return { fulfilled: true };
  }
  return { fulfilled: false, notFound: true };
}

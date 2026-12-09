import { NextResponse } from "next/server";
import { fulfillOrderByWebhook } from "@/lib/credits";
import { getRuntimeEnvVar } from "@/lib/d1";
import {
  fetchAnywayOrderAuthoritative,
  parseAnywayProductMap,
  verifyAnywayWebhookEd25519,
} from "@/lib/anyway-protocol";

export async function POST(request: Request) {
  try {
    const rawBuffer = new Uint8Array(await request.arrayBuffer());
    const signingKeyUrl = await getRuntimeEnvVar("ANYWAY_WEBHOOK_SIGNING_KEY_URL");

    const sigCheck = await verifyAnywayWebhookEd25519({
      rawBody: rawBuffer,
      webhookId: request.headers.get("webhook-id"),
      webhookTimestamp: request.headers.get("webhook-timestamp"),
      webhookSignature: request.headers.get("webhook-signature"),
      signingKeyUrl,
    });
    if (!sigCheck.valid) {
      return NextResponse.json({ error: sigCheck.reason }, { status: sigCheck.status });
    }

    const rawText = new TextDecoder().decode(rawBuffer);
    const event = JSON.parse(rawText) as {
      type?: string;
      event?: string;
      data?: {
        id?: string;
        orderId?: string;
        orgId?: string;
        merchantReference?: string;
        productId?: string;
        product?: { id?: string; productId?: string };
        metadata?: {
          site?: string;
          order_id?: string;
          user_id?: string;
          credits?: string;
        };
      };
    };

    const expectedOrgId = (await getRuntimeEnvVar("ANYWAY_ORG_ID"))?.trim() || "";
    const incomingOrgId = event.data?.orgId?.trim();
    if (expectedOrgId && incomingOrgId && incomingOrgId !== expectedOrgId) {
      return NextResponse.json({ error: "org_mismatch" }, { status: 403 });
    }

    const productMap = parseAnywayProductMap(await getRuntimeEnvVar("ANYWAY_PRODUCT_MAP"));
    const ownProductIds = new Set(Object.values(productMap).map((p) => p.productId));
    const eventProductId =
      event.data?.product?.id || event.data?.product?.productId || event.data?.productId || "";
    const meta = event.data?.metadata;

    // Cross-site broadcast guard inside shared org: return 200 ignored
    if (
      (meta?.site && meta.site !== "labelshelf.org") ||
      (ownProductIds.size > 0 && eventProductId && !ownProductIds.has(eventProductId))
    ) {
      return NextResponse.json({ received: true, ignored: "other_site_order" }, { status: 200 });
    }

    const eventType = (event.type || event.event || "").toLowerCase();
    if (eventType !== "order.paid" && eventType !== "checkout.session.completed" && eventType !== "payment.succeeded") {
      return NextResponse.json({ received: true, ignored: "non_paid_event" }, { status: 200 });
    }

    const apiKey =
      (await getRuntimeEnvVar("ANYWAY_API_KEY")) ||
      (await getRuntimeEnvVar("ANYWAY_MERCHANT_API_KEY"));
    const baseUrl = await getRuntimeEnvVar("ANYWAY_MERCHANT_API_BASE_URL");
    const remoteOrderId = event.data?.orderId || event.data?.id || "";

    if (!apiKey || !remoteOrderId) {
      return NextResponse.json({ error: "missing_order_or_api_key" }, { status: 503 });
    }

    const remoteOrder = await fetchAnywayOrderAuthoritative({
      apiKey,
      merchantApiBaseUrl: baseUrl,
      orderId: remoteOrderId,
    });
    if ((remoteOrder.status || "").toUpperCase() !== "PAID") {
      return NextResponse.json({ received: true, ignored: "order_not_paid" }, { status: 200 });
    }
    if (expectedOrgId && remoteOrder.orgId && remoteOrder.orgId !== expectedOrgId) {
      return NextResponse.json({ error: "authoritative_org_mismatch" }, { status: 403 });
    }
    const remoteProductId =
      remoteOrder.product?.id || remoteOrder.product?.productId || remoteOrder.productId || "";
    if (ownProductIds.size > 0 && remoteProductId && !ownProductIds.has(remoteProductId)) {
      return NextResponse.json({ received: true, ignored: "other_site_order" }, { status: 200 });
    }

    const localOrderId =
      remoteOrder.merchantReference ||
      remoteOrder.metadata?.order_id ||
      meta?.order_id ||
      event.data?.merchantReference ||
      "";
    if (!localOrderId) {
      return NextResponse.json({ received: true, ignored: "missing_merchant_reference" }, { status: 200 });
    }

    const result = await fulfillOrderByWebhook({
      orderId: localOrderId,
      userId: remoteOrder.metadata?.user_id || meta?.user_id,
      credits: Number(remoteOrder.metadata?.credits || meta?.credits || 0) || undefined,
      providerSessionId: remoteOrder.checkoutSessionId || remoteOrderId,
    });

    if (result.notFound) {
      return NextResponse.json({ received: true, ignored: "other_site_order" }, { status: 200 });
    }
    return NextResponse.json({ received: true, ...result }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Malformed webhook payload" }, { status: 400 });
  }
}

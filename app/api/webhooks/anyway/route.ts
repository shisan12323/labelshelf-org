import { NextResponse } from "next/server";
import { fulfillOrderByWebhook } from "@/lib/credits";
import { getRuntimeEnvVar } from "@/lib/d1";

export async function POST(request: Request) {
  try {
    const rawBody = await request.text();
    const webhookSecret = await getRuntimeEnvVar("ANYWAY_WEBHOOK_SECRET");
    const signature = request.headers.get("x-anyway-signature") || "";

    if (webhookSecret && signature) {
      const enc = new TextEncoder();
      const key = await crypto.subtle.importKey(
        "raw",
        enc.encode(webhookSecret),
        { name: "HMAC", hash: "SHA-256" },
        false,
        ["sign"]
      );
      const sigBuf = await crypto.subtle.sign("HMAC", key, enc.encode(rawBody));
      const expectedHex = Array.from(new Uint8Array(sigBuf))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
      if (signature !== expectedHex && signature !== `sha256=${expectedHex}`) {
        return NextResponse.json({ error: "Invalid webhook signature" }, { status: 401 });
      }
    }

    const event = JSON.parse(rawBody) as {
      type?: string;
      data?: {
        id?: string;
        metadata?: {
          site?: string;
          order_id?: string;
          user_id?: string;
          credits?: string;
        };
      };
    };

    const meta = event.data?.metadata;
    // Cross-site webhook guard: return 200 ignored for events belonging to other sites
    if (meta?.site && meta.site !== "labelshelf.org") {
      return NextResponse.json({ status: "ignored", reason: "cross_site_event" }, { status: 200 });
    }

    if (
      event.type === "checkout.session.completed" ||
      event.type === "payment.succeeded" ||
      event.type === "order.paid"
    ) {
      if (meta?.order_id && meta?.user_id && meta?.credits) {
        const result = await fulfillOrderByWebhook({
          orderId: meta.order_id,
          userId: meta.user_id,
          credits: Number(meta.credits) || 0,
          providerSessionId: event.data?.id,
        });
        return NextResponse.json({ status: "processed", ...result }, { status: 200 });
      }
    }

    return NextResponse.json({ status: "ignored" }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Malformed webhook payload" }, { status: 400 });
  }
}

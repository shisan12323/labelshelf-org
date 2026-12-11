import { NextResponse } from "next/server";
import { createGuestAccount, getCurrentUser } from "@/lib/auth";
import { createAnywayCheckout, getCreditPack } from "@/lib/credits";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      packId?: string;
      returnTo?: string;
      customerEmail?: string;
      attribution?: Record<string, string>;
    };
    const pack = getCreditPack(body.packId || "");
    if (!pack) {
      return NextResponse.json({ error: "Invalid credit pack selected." }, { status: 400 });
    }
    const cleanEmail =
      body.customerEmail && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(body.customerEmail.trim())
        ? body.customerEmail.trim().toLowerCase().slice(0, 160)
        : undefined;
    let user = await getCurrentUser();
    if (!user) {
      user = await createGuestAccount(request);
    }
    const url = new URL(request.url);
    const result = await createAnywayCheckout({
      userId: user.id,
      userEmail: cleanEmail || user.email,
      pack,
      origin: url.origin,
      returnTo: body.returnTo,
      attribution: body.attribution,
    });
    return NextResponse.json({ ...result, user });
  } catch {
    return NextResponse.json({ error: "Unable to initiate checkout." }, { status: 500 });
  }
}

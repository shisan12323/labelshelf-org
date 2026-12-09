import { NextResponse } from "next/server";
import { createGuestAccount, getCurrentUser } from "@/lib/auth";
import { createAnywayCheckout, getCreditPack } from "@/lib/credits";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { packId?: string };
    const pack = getCreditPack(body.packId || "");
    if (!pack) {
      return NextResponse.json({ error: "Invalid credit pack selected." }, { status: 400 });
    }
    let user = await getCurrentUser();
    if (!user) {
      user = await createGuestAccount();
    }
    const url = new URL(request.url);
    const result = await createAnywayCheckout({
      userId: user.id,
      userEmail: user.email,
      pack,
      origin: url.origin,
    });
    return NextResponse.json({ ...result, user });
  } catch {
    return NextResponse.json({ error: "Unable to initiate checkout." }, { status: 500 });
  }
}

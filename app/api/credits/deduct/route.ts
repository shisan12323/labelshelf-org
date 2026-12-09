import { NextResponse } from "next/server";
import { adjustUserCredits, createGuestAccount, getCurrentUser, syncFallbackSessionCredits } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { reason?: string; referenceId?: string; cost?: number };
    let user = await getCurrentUser();
    if (!user) {
      user = await createGuestAccount(request);
    }
    const cost = Math.max(1, Math.min(10, Math.round(body.cost || 1)));
    const res = await adjustUserCredits(
      user.id,
      -cost,
      body.reason || "clean_300dpi_export",
      body.referenceId || ""
    );
    if (!res.ok) {
      return NextResponse.json(
        { error: res.error || "Insufficient credits", credits: res.credits },
        { status: 402 }
      );
    }
    await syncFallbackSessionCredits(user, res.credits);
    return NextResponse.json({ ok: true, credits: res.credits });
  } catch {
    return NextResponse.json({ error: "Credit deduction failed" }, { status: 400 });
  }
}

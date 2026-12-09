import { NextResponse } from "next/server";
import { createGuestAccount, getCurrentUser } from "@/lib/auth";
import { checkApiRateLimit, rateLimitErrorResponse } from "@/lib/anti-abuse";

export async function POST(request: Request) {
  const existing = await getCurrentUser();
  if (existing) {
    return NextResponse.json({ user: existing });
  }
  const rl = await checkApiRateLimit(request, { scope: "auth_guest", limit: 12, windowSec: 900 });
  if (!rl.allowed) {
    return rateLimitErrorResponse(rl, "Too many guest session requests. Please wait a moment and retry.");
  }
  const user = await createGuestAccount(request);
  return NextResponse.json({ user });
}

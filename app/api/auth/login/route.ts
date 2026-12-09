import { NextResponse } from "next/server";
import { loginUser } from "@/lib/auth";
import { checkApiRateLimit, rateLimitErrorResponse } from "@/lib/anti-abuse";

export async function POST(request: Request) {
  try {
    const rl = await checkApiRateLimit(request, { scope: "auth_login", limit: 12, windowSec: 900 });
    if (!rl.allowed) {
      return rateLimitErrorResponse(rl, "Too many sign-in attempts. Please wait a few minutes and retry.");
    }
    const body = (await request.json()) as { email?: string; password?: string };
    const result = await loginUser(body.email || "", body.password || "");
    if (result.error || !result.user) {
      return NextResponse.json({ error: result.error || "Login failed" }, { status: 401 });
    }
    return NextResponse.json({ user: result.user });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}

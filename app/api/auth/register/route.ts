import { NextResponse } from "next/server";
import { registerUser } from "@/lib/auth";
import { checkApiRateLimit, rateLimitErrorResponse } from "@/lib/anti-abuse";

export async function POST(request: Request) {
  try {
    const rl = await checkApiRateLimit(request, { scope: "auth_register", limit: 12, windowSec: 900 });
    if (!rl.allowed) {
      return rateLimitErrorResponse(rl, "Too many registration attempts. Please try again in a few minutes.");
    }
    const body = (await request.json()) as {
      email?: string;
      password?: string;
      displayName?: string;
    };
    const result = await registerUser(body.email || "", body.password || "", body.displayName, false, request);
    if (result.error || !result.user) {
      return NextResponse.json({ error: result.error || "Registration failed" }, { status: 400 });
    }
    return NextResponse.json({ user: result.user });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}

import { NextResponse } from "next/server";
import { registerUser } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
      displayName?: string;
    };
    const result = await registerUser(body.email || "", body.password || "", body.displayName);
    if (result.error || !result.user) {
      return NextResponse.json({ error: result.error || "Registration failed" }, { status: 400 });
    }
    return NextResponse.json({ user: result.user });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}

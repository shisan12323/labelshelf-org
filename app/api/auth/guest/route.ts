import { NextResponse } from "next/server";
import { createGuestAccount, getCurrentUser } from "@/lib/auth";

export async function POST() {
  const existing = await getCurrentUser();
  if (existing) {
    return NextResponse.json({ user: existing });
  }
  const user = await createGuestAccount();
  return NextResponse.json({ user });
}

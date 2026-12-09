import { NextResponse } from "next/server";
import { getCurrentUser, getUserCreditLedger } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ user: null, ledger: [] });
  }
  const ledger = await getUserCreditLedger(user.id);
  return NextResponse.json({ user, ledger });
}

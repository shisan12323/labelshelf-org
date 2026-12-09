import { NextResponse } from "next/server";
import { getStorageObject } from "@/lib/r2";

export async function GET(
  _request: Request,
  context: { params: Promise<{ key: string[] }> }
) {
  const { key } = await context.params;
  const joined = (key || []).join("/");
  if (!joined || joined.includes("..")) {
    return NextResponse.json({ error: "Invalid storage key" }, { status: 400 });
  }
  const obj = await getStorageObject(joined);
  if (!obj) {
    return NextResponse.json({ error: "Object not found" }, { status: 404 });
  }
  return new NextResponse(Buffer.from(obj.data), {
    status: 200,
    headers: {
      "Content-Type": obj.contentType,
      "Cache-Control": "private, max-age=3600",
    },
  });
}

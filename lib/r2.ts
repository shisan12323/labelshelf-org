import { getCloudflareContext } from "@opennextjs/cloudflare";

export interface R2ObjectBodyLike {
  arrayBuffer(): Promise<ArrayBuffer>;
  httpMetadata?: { contentType?: string };
  size: number;
}

export interface R2BucketLike {
  put(
    key: string,
    value: ArrayBuffer | Uint8Array | string,
    options?: { httpMetadata?: { contentType?: string } }
  ): Promise<unknown>;
  get(key: string): Promise<R2ObjectBodyLike | null>;
}

const memoryStore = new Map<string, { data: Uint8Array; contentType: string }>();

export async function getR2Bucket(): Promise<R2BucketLike | null> {
  try {
    const ctx = await getCloudflareContext({ async: true });
    const env = ctx?.env as Record<string, unknown> | undefined;
    const bucket = env?.R2_BUCKET as R2BucketLike | undefined;
    if (bucket && typeof bucket.put === "function" && typeof bucket.get === "function") {
      return bucket;
    }
    return null;
  } catch {
    return null;
  }
}

export async function putStorageObject(
  key: string,
  data: Uint8Array,
  contentType: string
): Promise<{ key: string; storage: "r2" | "memory" }> {
  const cleanKey = key.replace(/^\/+/, "");
  const bucket = await getR2Bucket();
  if (bucket) {
    await bucket.put(cleanKey, data, { httpMetadata: { contentType } });
    return { key: cleanKey, storage: "r2" };
  }
  memoryStore.set(cleanKey, { data, contentType });
  return { key: cleanKey, storage: "memory" };
}

export async function getStorageObject(
  key: string
): Promise<{ data: Uint8Array; contentType: string } | null> {
  const cleanKey = key.replace(/^\/+/, "");
  const bucket = await getR2Bucket();
  if (bucket) {
    const obj = await bucket.get(cleanKey);
    if (!obj) return null;
    const buf = await obj.arrayBuffer();
    return {
      data: new Uint8Array(buf),
      contentType: obj.httpMetadata?.contentType || "application/octet-stream",
    };
  }
  return memoryStore.get(cleanKey) || null;
}

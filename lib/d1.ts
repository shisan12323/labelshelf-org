import { getCloudflareContext } from "@opennextjs/cloudflare";

export interface D1PreparedStatementLike {
  bind(...values: unknown[]): D1PreparedStatementLike;
  first<T = Record<string, unknown>>(colName?: string): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[]; success: boolean }>;
  run(): Promise<{ success: boolean; meta?: Record<string, unknown> }>;
}

export interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatementLike;
}

export async function getD1(): Promise<D1DatabaseLike | null> {
  try {
    const ctx = await getCloudflareContext({ async: true });
    const env = ctx?.env as Record<string, unknown> | undefined;
    const db = env?.DB as D1DatabaseLike | undefined;
    if (db && typeof db.prepare === "function") {
      return db;
    }
    return null;
  } catch {
    return null;
  }
}

export async function getRuntimeEnvVar(key: string): Promise<string | undefined> {
  try {
    const ctx = await getCloudflareContext({ async: true });
    const env = ctx?.env as Record<string, unknown> | undefined;
    const val = env?.[key];
    if (typeof val === "string" && val.length > 0) return val;
  } catch {
    // Fallback to process.env
  }
  return process.env[key];
}

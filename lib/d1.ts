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

function createSupabaseD1Adapter(url: string, serviceRoleKey: string, schema: string): D1DatabaseLike {
  const endpoint = `${url.replace(/\/+$/, "")}/rest/v1/rpc/d1_exec`;
  const exec = async (sql: string, params: unknown[]) => {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`,
        "Content-Type": "application/json",
        "Content-Profile": schema,
        "Accept-Profile": schema,
      },
      body: JSON.stringify({
        p_sql: sql,
        p_params: params.map((v) => (v === undefined ? null : v)),
      }),
    });
    if (!res.ok) {
      const txt = await res.text().catch(() => "");
      throw new Error(`Supabase SQL error (${res.status}): ${txt.slice(0, 220)}`);
    }
    return (await res.json()) as { rows?: Record<string, unknown>[]; changes?: number };
  };

  const makeStmt = (query: string, params: unknown[] = []): D1PreparedStatementLike => ({
    bind(...values: unknown[]) {
      return makeStmt(query, values);
    },
    async first<T = Record<string, unknown>>(colName?: string): Promise<T | null> {
      const data = await exec(query, params);
      const row = data.rows?.[0];
      if (!row) return null;
      if (colName) return (row[colName] as T) ?? null;
      return row as T;
    },
    async all<T = Record<string, unknown>>(): Promise<{ results: T[]; success: boolean }> {
      const data = await exec(query, params);
      return { results: (data.rows ?? []) as T[], success: true };
    },
    async run(): Promise<{ success: boolean; meta?: Record<string, unknown> }> {
      const data = await exec(query, params);
      return { success: true, meta: { changes: Number(data.changes ?? 0) } };
    },
  });

  return {
    prepare(query: string) {
      return makeStmt(query);
    },
  };
}

export async function getD1(): Promise<D1DatabaseLike | null> {
  try {
    const ctx = await getCloudflareContext({ async: true });
    const env = ctx?.env as Record<string, unknown> | undefined;
    const db = env?.DB as D1DatabaseLike | undefined;
    if (db && typeof db.prepare === "function") {
      return db;
    }
    const supaUrl = (typeof env?.SUPABASE_URL === "string" && env.SUPABASE_URL) || process.env.SUPABASE_URL;
    const supaKey =
      (typeof env?.SUPABASE_SERVICE_ROLE_KEY === "string" && env.SUPABASE_SERVICE_ROLE_KEY) ||
      process.env.SUPABASE_SERVICE_ROLE_KEY;
    const supaSchema =
      (typeof env?.SUPABASE_SCHEMA === "string" && env.SUPABASE_SCHEMA) ||
      process.env.SUPABASE_SCHEMA ||
      "labelshelf";
    if (supaUrl && supaKey) {
      return createSupabaseD1Adapter(supaUrl, supaKey, supaSchema);
    }
    return null;
  } catch {
    const supaUrl = process.env.SUPABASE_URL;
    const supaKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (supaUrl && supaKey) {
      return createSupabaseD1Adapter(supaUrl, supaKey, process.env.SUPABASE_SCHEMA || "labelshelf");
    }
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

import { cookies } from "next/headers";
import { getD1, getRuntimeEnvVar } from "./d1";
import { evaluateFreeTrialGrant, FREE_TRIAL_CREDITS, recordTrialSignalAndSealDevice } from "./anti-abuse";

export const SESSION_COOKIE_NAME = "ls_session";
export const WELCOME_CREDITS = FREE_TRIAL_CREDITS;

export interface SessionUser {
  id: string;
  email: string;
  displayName: string;
  isGuest: boolean;
  credits: number;
}

interface MemoryUserRecord {
  id: string;
  email: string;
  passwordHash: string;
  displayName: string;
  isGuest: boolean;
  credits: number;
  createdAt: string;
}

// Local dev / unbound-D1 fallback store
const memUsers = new Map<string, MemoryUserRecord>();
const memUsersByEmail = new Map<string, string>();
const memLedger: Array<{ id: string; userId: string; delta: number; reason: string; createdAt: string }> = [];

function toHex(buf: ArrayBuffer | Uint8Array): string {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function fromHex(hex: string): Uint8Array {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return bytes;
}

export function randomId(prefix: string): string {
  const arr = new Uint8Array(12);
  crypto.getRandomValues(arr);
  return `${prefix}_${toHex(arr)}`;
}

export async function hashPassword(password: string): Promise<string> {
  const salt = new Uint8Array(16);
  crypto.getRandomValues(salt);
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" },
    keyMaterial,
    256
  );
  return `pbkdf2_sha256$100000$${toHex(salt)}$${toHex(bits)}`;
}

export async function verifyPassword(password: string, storedHash: string): Promise<boolean> {
  const parts = storedHash.split("$");
  if (parts.length !== 4 || parts[0] !== "pbkdf2_sha256") return false;
  const iterations = Number(parts[1]) || 100000;
  const salt = fromHex(parts[2]);
  const expected = parts[3];
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: salt.buffer as ArrayBuffer, iterations, hash: "SHA-256" },
    keyMaterial,
    256
  );
  return toHex(bits) === expected;
}

async function getSessionSecret(): Promise<string> {
  return (await getRuntimeEnvVar("SESSION_SECRET")) || "labelshelf_org_local_hmac_dev_secret_v1";
}

async function signPayload(payloadB64: string): Promise<string> {
  const secret = await getSessionSecret();
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(payloadB64));
  return toHex(sig);
}

function b64UrlEncode(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function b64UrlDecode(input: string): string {
  const pad = input.length % 4 === 0 ? "" : "=".repeat(4 - (input.length % 4));
  const b64 = input.replace(/-/g, "+").replace(/_/g, "/") + pad;
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export interface SessionTokenPayload {
  uid: string;
  exp: number;
  em?: string;
  dn?: string;
  g?: boolean;
  cr?: number;
}

export async function createSessionToken(
  userId: string,
  meta?: { email?: string; displayName?: string; isGuest?: boolean; credits?: number }
): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 30;
  const payload = b64UrlEncode(
    JSON.stringify({
      uid: userId,
      exp,
      em: meta?.email,
      dn: meta?.displayName,
      g: meta?.isGuest,
      cr: typeof meta?.credits === "number" ? meta.credits : undefined,
    })
  );
  const sig = await signPayload(payload);
  return `${payload}.${sig}`;
}

export async function verifySessionToken(token: string): Promise<SessionTokenPayload | null> {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expected = await signPayload(payload);
  if (sig !== expected) return null;
  try {
    const parsed = JSON.parse(b64UrlDecode(payload)) as {
      uid?: string;
      exp?: number;
      em?: string;
      dn?: string;
      g?: boolean;
      cr?: number;
    };
    if (!parsed.uid || !parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return {
      uid: parsed.uid,
      exp: parsed.exp,
      em: parsed.em,
      dn: parsed.dn,
      g: parsed.g,
      cr: typeof parsed.cr === "number" ? parsed.cr : undefined,
    };
  } catch {
    return null;
  }
}

export async function setSessionCookie(
  userId: string,
  meta?: { email?: string; displayName?: string; isGuest?: boolean; credits?: number }
): Promise<void> {
  const token = await createSessionToken(userId, meta);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

export async function getUserById(userId: string): Promise<SessionUser | null> {
  const db = await getD1();
  if (db) {
    const row = await db
      .prepare("SELECT id, email, display_name, is_guest, credits FROM users WHERE id = ?")
      .bind(userId)
      .first<{ id: string; email: string; display_name: string; is_guest: number; credits: number }>();
    if (!row) return null;
    return {
      id: row.id,
      email: row.email,
      displayName: row.display_name || row.email.split("@")[0],
      isGuest: Boolean(row.is_guest),
      credits: Number(row.credits) || 0,
    };
  }
  const u = memUsers.get(userId);
  if (!u) return null;
  return {
    id: u.id,
    email: u.email,
    displayName: u.displayName,
    isGuest: u.isGuest,
    credits: u.credits,
  };
}

export async function getCurrentUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  const verified = await verifySessionToken(token);
  if (!verified) return null;

  const db = await getD1();
  if (db) {
    return getUserById(verified.uid);
  }

  // Stateless cross-isolate fallback when Cloudflare D1 is not bound yet
  let u = memUsers.get(verified.uid);
  const tokenCredits = typeof verified.cr === "number" ? verified.cr : 0;
  if (!u) {
    const fallbackEmail = verified.em || `${verified.uid}@guest.labelshelf.org`;
    u = {
      id: verified.uid,
      email: fallbackEmail,
      passwordHash: "",
      displayName: verified.dn || `Maker ${verified.uid.slice(-4).toUpperCase()}`,
      isGuest: verified.g === false ? false : true,
      credits: tokenCredits,
      createdAt: new Date().toISOString(),
    };
    memUsers.set(u.id, u);
    memUsersByEmail.set(u.email, u.id);
  } else if (typeof verified.cr === "number" && u.credits !== verified.cr) {
    u.credits = verified.cr;
  }
  return {
    id: u.id,
    email: u.email,
    displayName: u.displayName,
    isGuest: u.isGuest,
    credits: u.credits,
  };
}

export async function syncFallbackSessionCredits(user: SessionUser, newCredits: number): Promise<void> {
  const db = await getD1();
  if (db) return;
  await setSessionCookie(user.id, {
    email: user.email,
    displayName: user.displayName,
    isGuest: user.isGuest,
    credits: newCredits,
  });
}

export async function registerUser(
  email: string,
  password: string,
  displayName?: string,
  isGuest = false,
  request?: Request
): Promise<{ user?: SessionUser; error?: string }> {
  const normEmail = email.trim().toLowerCase();
  if (!normEmail || !normEmail.includes("@")) {
    return { error: "Please enter a valid email address." };
  }
  if (!isGuest && password.length < 8) {
    return { error: "Password must be at least 8 characters." };
  }

  const userId = randomId("usr");
  const pwHash = await hashPassword(password);
  const name = (displayName || normEmail.split("@")[0]).trim().slice(0, 60);
  const decision = await evaluateFreeTrialGrant({ request, email: normEmail });
  const initialCredits = decision.grantCredits;
  const db = await getD1();

  if (db) {
    const existing = await db
      .prepare("SELECT id FROM users WHERE email = ?")
      .bind(normEmail)
      .first<{ id: string }>();
    if (existing) {
      return { error: "An account with this email already exists." };
    }
    await db
      .prepare(
        "INSERT INTO users (id, email, password_hash, display_name, is_guest, credits) VALUES (?, ?, ?, ?, ?, ?)"
      )
      .bind(userId, normEmail, pwHash, name, isGuest ? 1 : 0, initialCredits)
      .run();
    if (initialCredits > 0) {
      await db
        .prepare("INSERT INTO credit_ledger (id, user_id, delta, reason) VALUES (?, ?, ?, ?)")
        .bind(randomId("led"), userId, initialCredits, "welcome_bonus")
        .run();
    }
  } else {
    if (memUsersByEmail.has(normEmail)) {
      return { error: "An account with this email already exists." };
    }
    memUsers.set(userId, {
      id: userId,
      email: normEmail,
      passwordHash: pwHash,
      displayName: name,
      isGuest,
      credits: initialCredits,
      createdAt: new Date().toISOString(),
    });
    memUsersByEmail.set(normEmail, userId);
    if (initialCredits > 0) {
      memLedger.push({
        id: randomId("led"),
        userId,
        delta: initialCredits,
        reason: "welcome_bonus",
        createdAt: new Date().toISOString(),
      });
    }
  }

  await recordTrialSignalAndSealDevice(userId, decision);

  await setSessionCookie(userId, {
    email: normEmail,
    displayName: name,
    isGuest,
    credits: initialCredits,
  });
  return {
    user: {
      id: userId,
      email: normEmail,
      displayName: name,
      isGuest,
      credits: initialCredits,
    },
  };
}

export async function loginUser(
  email: string,
  password: string
): Promise<{ user?: SessionUser; error?: string }> {
  const normEmail = email.trim().toLowerCase();
  const db = await getD1();

  if (db) {
    const row = await db
      .prepare("SELECT id, email, password_hash, display_name, is_guest, credits FROM users WHERE email = ?")
      .bind(normEmail)
      .first<{
        id: string;
        email: string;
        password_hash: string;
        display_name: string;
        is_guest: number;
        credits: number;
      }>();
    if (!row || !(await verifyPassword(password, row.password_hash))) {
      return { error: "Invalid email or password." };
    }
    await setSessionCookie(row.id, {
      email: row.email,
      displayName: row.display_name || row.email.split("@")[0],
      isGuest: Boolean(row.is_guest),
      credits: Number(row.credits) || 0,
    });
    return {
      user: {
        id: row.id,
        email: row.email,
        displayName: row.display_name || row.email.split("@")[0],
        isGuest: Boolean(row.is_guest),
        credits: Number(row.credits) || 0,
      },
    };
  }

  const uid = memUsersByEmail.get(normEmail);
  if (!uid) return { error: "Invalid email or password." };
  const record = memUsers.get(uid);
  if (!record || !(await verifyPassword(password, record.passwordHash))) {
    return { error: "Invalid email or password." };
  }
  await setSessionCookie(record.id, {
    email: record.email,
    displayName: record.displayName,
    isGuest: record.isGuest,
    credits: record.credits,
  });
  return {
    user: {
      id: record.id,
      email: record.email,
      displayName: record.displayName,
      isGuest: record.isGuest,
      credits: record.credits,
    },
  };
}

export async function createGuestAccount(request?: Request): Promise<SessionUser> {
  const suffix = randomId("g").slice(2, 10);
  const guestEmail = `guest-${suffix}@guest.labelshelf.org`;
  const randomPw = randomId("pw") + randomId("pw");
  const result = await registerUser(guestEmail, randomPw, `Maker ${suffix.slice(0, 4).toUpperCase()}`, true, request);
  if (!result.user) {
    throw new Error(result.error || "Failed to create guest session");
  }
  return result.user;
}

export async function adjustUserCredits(
  userId: string,
  delta: number,
  reason: string,
  referenceId = ""
): Promise<{ ok: boolean; credits: number; error?: string }> {
  const db = await getD1();
  if (db) {
    if (delta < 0) {
      const cost = Math.abs(delta);
      const upd = await db
        .prepare("UPDATE users SET credits = credits - ?, updated_at = datetime('now') WHERE id = ? AND credits >= ?")
        .bind(cost, userId, cost)
        .run();
      const changed = Number((upd as { meta?: { changes?: number } })?.meta?.changes ?? 0);
      const row = await db
        .prepare("SELECT credits FROM users WHERE id = ?")
        .bind(userId)
        .first<{ credits: number }>();
      if (!row) return { ok: false, credits: 0, error: "User not found" };
      if (changed === 0) {
        return { ok: false, credits: Number(row.credits), error: "Insufficient credits" };
      }
      await db
        .prepare("INSERT INTO credit_ledger (id, user_id, delta, reason, reference_id) VALUES (?, ?, ?, ?, ?)")
        .bind(randomId("led"), userId, delta, reason, referenceId)
        .run();
      return { ok: true, credits: Number(row.credits) };
    }

    await db
      .prepare("UPDATE users SET credits = credits + ?, updated_at = datetime('now') WHERE id = ?")
      .bind(delta, userId)
      .run();
    const row = await db
      .prepare("SELECT credits FROM users WHERE id = ?")
      .bind(userId)
      .first<{ credits: number }>();
    if (!row) return { ok: false, credits: 0, error: "User not found" };
    await db
      .prepare("INSERT INTO credit_ledger (id, user_id, delta, reason, reference_id) VALUES (?, ?, ?, ?, ?)")
      .bind(randomId("led"), userId, delta, reason, referenceId)
      .run();
    return { ok: true, credits: Number(row.credits) };
  }

  const u = memUsers.get(userId);
  if (!u) return { ok: false, credits: 0, error: "User not found" };
  const nextCredits = u.credits + delta;
  if (nextCredits < 0) return { ok: false, credits: u.credits, error: "Insufficient credits" };
  u.credits = nextCredits;
  memLedger.push({
    id: randomId("led"),
    userId,
    delta,
    reason,
    createdAt: new Date().toISOString(),
  });
  return { ok: true, credits: nextCredits };
}

export async function getUserCreditLedger(userId: string) {
  const db = await getD1();
  if (db) {
    const { results } = await db
      .prepare("SELECT id, delta, reason, reference_id, created_at FROM credit_ledger WHERE user_id = ? ORDER BY created_at DESC LIMIT 30")
      .bind(userId)
      .all<{ id: string; delta: number; reason: string; reference_id: string; created_at: string }>();
    return results;
  }
  return memLedger
    .filter((l) => l.userId === userId)
    .slice(-30)
    .reverse()
    .map((l) => ({
      id: l.id,
      delta: l.delta,
      reason: l.reason,
      reference_id: "",
      created_at: l.createdAt,
    }));
}

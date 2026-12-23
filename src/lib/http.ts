/** Small helpers shared by the checkout API routes. */
import { NextResponse } from "next/server";

export const respond = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });

/** Only pages on this site may post to the checkout routes. */
export function sameSite(request: Request) {
  const origin = request.headers.get("origin") || "";
  if (!origin) return true;
  const host = (request.headers.get("x-forwarded-host") || request.headers.get("host") || "").toLowerCase().replace(/:\d+$/, "");
  try {
    return new URL(origin).hostname.toLowerCase() === host;
  } catch {
    return false;
  }
}

/** Read a JSON object body (capped in size). Returns null if it isn't one. */
export async function readJson(request: Request, max = 16384): Promise<Record<string, unknown> | null> {
  const raw = (await request.text()).slice(0, max);
  try {
    const data = JSON.parse(raw);
    return data && typeof data === "object" && !Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
}

/** Best-effort per-visitor limit (per server instance). */
export function rateLimiter(limit: number, windowSeconds: number) {
  const hits = new Map<string, number[]>();
  return (request: Request) => {
    const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || request.headers.get("x-real-ip") || "unknown";
    const now = Date.now() / 1000;
    const recent = (hits.get(ip) || []).filter((t) => t > now - windowSeconds);
    if (recent.length >= limit) return false;
    recent.push(now);
    hits.set(ip, recent);
    return true;
  };
}

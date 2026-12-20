/**
 * Partner With Us: receives the enquiry form and emails it to the Everiq business team.
 * This is the Next.js port of the original api/enquiry.php, with the same checks and the
 * same JSON responses, so the form on /partner/ behaves exactly as before:
 *  - only POSTs from this site, a hidden spam trap, a minimum fill time and a per-visitor limit;
 *  - every field is checked against src/data/partner-form.json (422 + field errors);
 *  - the enquiry is emailed to TO_EMAIL with Reply-To set to the visitor (via Resend);
 *  - the visitor gets a short acknowledgement (best effort).
 * The PHP version also appended each enquiry to a file; serverless hosting has no persistent
 * disk, so the full enquiry is written to the server log instead.
 */
import { NextResponse } from "next/server";
import { Resend } from "resend";
import form from "@/data/partner-form.json";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TO_EMAIL = process.env.ENQUIRY_TO_EMAIL || "business@triyobeverages.com";
const FROM_EMAIL = process.env.ENQUIRY_FROM_EMAIL || "business@triyobeverages.com";
const FROM_NAME = "Everiq website";
const RATE_LIMIT = 5; // enquiries per visitor...
const RATE_WINDOW = 600; // ...per this many seconds
const MIN_SECONDS = 3; // faster than this is a bot

type Question = { id: string; label: string; type: string; options?: string[] };
type Category = { id: string; label: string; questions: Question[] };

const hitsByIp = new Map<string, number[]>(); // per server instance (best effort, like the PHP temp file)

const respond = (status: number, body: Record<string, unknown>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });

/** Trim, drop control characters, cap length. Single-line values also lose line breaks. */
function clean(v: unknown, max: number, multiline = false): string {
  if (typeof v !== "string") return "";
  let s = v.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "");
  if (!multiline) s = s.replace(/[\r\n]+/g, " ");
  return Array.from(s.trim()).slice(0, max).join("");
}

const istNow = () =>
  new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true });

export async function POST(request: Request) {
  // Only this site may post here.
  const origin = request.headers.get("origin") || "";
  const host = (request.headers.get("x-forwarded-host") || request.headers.get("host") || "").toLowerCase().replace(/:\d+$/, "");
  if (origin) {
    let originHost = "";
    try { originHost = new URL(origin).hostname.toLowerCase(); } catch {}
    if (originHost !== host) return respond(403, { ok: false, error: "origin" });
  }

  const raw = (await request.text()).slice(0, 65536);
  let data: Record<string, unknown>;
  try {
    data = JSON.parse(raw);
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error();
  } catch {
    return respond(400, { ok: false, error: "bad-request" });
  }

  // Spam trap: real visitors never fill the hidden field, and take a few seconds.
  const started = Number.isFinite(Number(data.startedAt)) ? Math.trunc(Number(data.startedAt)) : 0;
  if (clean(data.website, 200) !== "" || (started > 0 && Date.now() - started < MIN_SECONDS * 1000)) {
    return respond(200, { ok: true }); // look successful, send nothing
  }

  // Per-visitor limit.
  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || request.headers.get("x-real-ip") || "unknown";
  const now = Math.floor(Date.now() / 1000);
  const hits = (hitsByIp.get(ip) || []).filter((t) => t > now - RATE_WINDOW);
  if (hits.length >= RATE_LIMIT) return respond(429, { ok: false, error: "rate" });

  // --- Validate against the form definition ---
  const errors: Record<string, string> = {};
  const about = (data.about && typeof data.about === "object" ? data.about : {}) as Record<string, unknown>;
  const a = {
    fullName: clean(about.fullName, 120),
    business: clean(about.business, 160),
    email: clean(about.email, 160),
    dial: clean(about.dial ?? "+91", 6),
    phone: clean(about.phone, 30),
    city: clean(about.city, 80),
    state: clean(about.state, 80),
    web: clean(about.web, 200),
  };
  for (const k of ["fullName", "business", "email", "phone", "city", "state"] as const) if (a[k] === "") errors[k] = "required";
  if (a.email !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email)) errors.email = "email";
  const digits = a.phone.replace(/\D/g, "");
  if (a.phone !== "" && (digits.length < 6 || digits.length > 15)) errors.phone = "phone";
  if (!form.dialCodes.includes(a.dial)) a.dial = "+91";
  if (a.state !== "" && !form.indianStates.includes(a.state)) errors.state = "state";

  const category = (form.categories as Category[]).find((c) => c.id === data.category) || null;
  if (!category) errors.category = "required";

  const answers: { q: string; a: string }[] = [];
  const given = (data.answers && typeof data.answers === "object" ? data.answers : {}) as Record<string, unknown>;
  if (category) {
    for (const q of category.questions) {
      const v: unknown = given[q.id] ?? "";
      let out = "";
      switch (q.type) {
        case "single":
          out = clean(v, 120);
          if (out !== "" && !(q.options || []).includes(out)) out = "";
          break;
        case "multi": {
          const picked = Array.isArray(v) ? v.map((x) => clean(x, 120)) : [];
          out = (q.options || []).filter((o) => picked.includes(o)).join(", ");
          break;
        }
        case "date":
          out = clean(v, 10);
          if (out !== "" && !/^\d{4}-\d{2}-\d{2}$/.test(out)) out = "";
          break;
        case "textarea":
          out = clean(v, 3000, true);
          break;
        default:
          out = clean(v, 300);
      }
      answers.push({ q: q.label, a: out });
    }
  }
  const notes = clean(data.notes, 3000, true);

  if (Object.keys(errors).length) return respond(422, { ok: false, error: "invalid", fields: errors });
  const cat = category as Category;

  // --- Log (replaces the PHP enquiries.jsonl file) ---
  console.log("[enquiry]", JSON.stringify({ received: new Date().toISOString(), category: cat.label, about: a, answers, notes }));

  // --- Email the business team ---
  const labels = Object.fromEntries(form.aboutFields.map((f) => [f.id, f.label])) as Record<string, string>;
  const lines = [
    "New partner enquiry from the Everiq website",
    "",
    `How would you like to partner with Everiq?: ${cat.label}`,
    "",
    "A LITTLE ABOUT YOU",
    `${labels.fullName}: ${a.fullName}`,
    `${labels.business}: ${a.business}`,
    `${labels.email}: ${a.email}`,
    `${labels.phone}: ${a.dial} ${a.phone}`,
    `${labels.city}: ${a.city}`,
    `${labels.state}: ${a.state}`,
    `${labels.web}: ${a.web !== "" ? a.web : "—"}`,
    "",
    "TELL US ABOUT YOUR BUSINESS",
  ];
  for (const row of answers) lines.push(row.q, "  " + (row.a !== "" ? row.a.replace(/\n/g, "\n  ") : "—"));
  lines.push("", "ANYTHING ELSE?", notes !== "" ? notes : "—", "", `Received: ${istNow()} IST`, `Reply to this email to answer ${a.fullName} directly.`);

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[enquiry] RESEND_API_KEY is not set; the enquiry was not emailed.");
    return respond(500, { ok: false, error: "send", saved: false });
  }
  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: `${FROM_NAME} <${FROM_EMAIL}>`,
    to: [TO_EMAIL],
    replyTo: a.email,
    subject: `Partner enquiry: ${cat.label} – ${a.business}`,
    text: lines.join("\r\n"),
  });
  // If the email didn't go, tell the visitor (the page then offers the email address and WhatsApp).
  if (error) {
    console.error("[enquiry] Resend error:", error);
    return respond(500, { ok: false, error: "send", saved: false });
  }

  hits.push(now);
  hitsByIp.set(ip, hits);

  // --- Acknowledge the visitor (best effort) ---
  try {
    await resend.emails.send({
      from: `${FROM_NAME} <${FROM_EMAIL}>`,
      to: [a.email],
      replyTo: TO_EMAIL,
      subject: "Thank you for reaching out – Everiq",
      text: [`Hi ${a.fullName},`, "", "Thank you for reaching out.", "We've received your enquiry. The Everiq team will be in touch with you soon.", "", "The Everiq team", TO_EMAIL].join("\r\n"),
    });
  } catch {}

  return respond(200, { ok: true, emailed: true });
}

export function GET() {
  return respond(405, { ok: false, error: "method" });
}

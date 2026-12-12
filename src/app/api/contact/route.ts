import { createHash } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { contactSchema, invalidFields } from "@/lib/validations";
import { acknowledgementEmail, notificationEmail, sendEmail } from "@/lib/resend";

const reply = (status: number, body: object) => Response.json(body, { status });

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) return reply(415, { error: "invalid" });
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) return reply(403, { error: "invalid" });

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 20_000) return reply(413, { error: "invalid" });
    body = JSON.parse(raw);
    if (!body || typeof body !== "object") throw new Error();
  } catch { return reply(400, { error: "invalid" }); }

  // Anti-robots : champ piège rempli ou formulaire envoyé en moins de 3 secondes.
  if (body.website || !(Number(body.elapsed) >= 3000)) return reply(200, { ok: true });

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return reply(400, { error: "invalid", fields: invalidFields(body) });
  const message = parsed.data;

  const { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, RESEND_API_KEY, RESEND_FROM_EMAIL } = process.env;
  const to = process.env.CONTACT_EMAIL || process.env.CONTACT_TO_EMAIL;

  let saved = false;
  if (SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY) {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "";
    const db = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, { auth: { persistSession: false } });
    const { data, error } = await db.rpc("submit_message", {
      p_full_name: message.full_name, p_email: message.email, p_subject: message.subject, p_project_type: message.project_type,
      p_budget: message.budget, p_message: message.message,
      p_ip_hash: ip ? createHash("sha256").update(`${ip}|${SUPABASE_URL}`).digest("hex").slice(0, 32) : "",
    });
    if (error) console.error("Supabase", error.message);
    if (data === "rate_limited") return reply(429, { error: "rate" });
    saved = data === "ok";
  }

  let notified = false;
  if (RESEND_API_KEY && to) {
    const from = RESEND_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";
    notified = await sendEmail(RESEND_API_KEY, { from, to, reply_to: message.email, ...notificationEmail(message) });
    // Accusé de réception : uniquement avec un expéditeur sur un domaine vérifié.
    if (saved && notified && RESEND_FROM_EMAIL) {
      await sendEmail(RESEND_API_KEY, { from, to: message.email, ...acknowledgementEmail(body.lang === "en" ? "en" : "fr") });
    }
  } else console.error("Resend : RESEND_API_KEY ou CONTACT_EMAIL manquant, aucune notification envoyée");

  if (!saved && !notified) return reply(502, { error: "failed" });
  return reply(200, { ok: true });
}

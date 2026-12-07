// Fonction serveur Vercel : enregistre le message (Supabase) puis l'envoie par e-mail (Resend).
// Les clés sont lues dans les variables d'environnement, jamais envoyées au navigateur.
const hits = new Map(); // limite simple par adresse IP (par instance serveur)

const clean = (v) => (typeof v === "string" ? v.trim() : "");

module.exports = async (req, res) => {
  const reply = (code, body) => res.status(code).json(body);
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return reply(405, { error: "Méthode non autorisée." }); }
  if (!String(req.headers["content-type"] || "").includes("application/json")) return reply(415, { error: "Format non accepté." });

  let body;
  try { body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {}; }
  catch { return reply(400, { error: "Requête invalide." }); }

  if (clean(body.website)) return reply(200, { ok: true }); // piège anti-robot

  const name = clean(body.name).replace(/[\r\n]+/g, " ");
  const email = clean(body.email);
  const subject = clean(body.subject).replace(/[\r\n]+/g, " ");
  const message = clean(body.message);
  const valid =
    name.length >= 2 && name.length <= 100 &&
    email.length >= 5 && email.length <= 150 && /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) &&
    subject.length >= 3 && subject.length <= 150 &&
    message.length >= 10 && message.length <= 3000;
  if (!valid) return reply(400, { error: "Certains champs sont invalides." });

  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= 5) return reply(429, { error: "Trop de messages. Réessayez dans quelques minutes." });
  hits.set(ip, [...recent, now]);

  const { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;

  let saved = false;
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/contact_messages`, {
      method: "POST",
      headers: { apikey: SUPABASE_PUBLISHABLE_KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ name, email, subject, message }),
    });
    saved = r.ok;
    if (!r.ok) console.error("Supabase", r.status, await r.text());
  } catch (err) { console.error("Supabase", err.message); }

  let sent = false;
  if (RESEND_API_KEY && CONTACT_TO_EMAIL) {
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
          to: [CONTACT_TO_EMAIL],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `Nom : ${name}\nE-mail : ${email}\nSujet : ${subject}\n\n${message}`,
        }),
      });
      sent = r.ok;
      if (!r.ok) console.error("Resend", r.status, await r.text());
    } catch (err) { console.error("Resend", err.message); }
  } else console.error("Resend : variables RESEND_API_KEY ou CONTACT_TO_EMAIL manquantes");

  // Un message enregistré n'est pas perdu, même si l'e-mail n'est pas parti.
  if (!saved && !sent) return reply(502, { error: "L'envoi a échoué. Contactez-moi par WhatsApp ou par téléphone." });
  return reply(200, { ok: true });
};

import type { ContactInput } from "./validations";

export const escapeHtml = (v: string) => v.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function layout(title: string, body: string) {
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;background:#F8FAFC;font-family:Arial,Helvetica,sans-serif;color:#0B1020">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #E2E8F0;border-radius:12px;overflow:hidden">
<tr><td style="background:#0B1020;padding:20px 24px"><span style="display:inline-block;background:#4263EB;color:#fff;font-weight:700;border-radius:6px;padding:4px 9px">JM</span><span style="color:#F8FAFC;font-weight:700;margin-left:10px">Justin MABIALA</span></td></tr>
<tr><td style="height:4px;background:#FF8A3D;line-height:4px">&nbsp;</td></tr>
<tr><td style="padding:24px;font-size:15px;line-height:1.6"><h1 style="font-size:20px;margin:0 0 16px">${title}</h1>${body}</td></tr>
<tr><td style="padding:16px 24px;border-top:1px solid #E2E8F0;font-size:13px;color:#475569">Justin MABIALA MABIALA<br>Informaticien et développeur web, Boma (RDC)<br>AGIR, C'EST RÉUSSIR.</td></tr>
</table></td></tr></table></body></html>`;
}

export function notificationEmail(m: ContactInput) {
  const rows = [["Nom", m.full_name], ["E-mail", m.email], ["Sujet", m.subject], ["Type de projet", m.project_type], ["Budget", m.budget || "Non précisé"]];
  return {
    subject: `[Portfolio] ${m.subject}`,
    html: layout("Nouveau message", `<table role="presentation" cellpadding="4">${rows.map(([k, v]) => `<tr><td style="color:#475569;vertical-align:top">${k}</td><td>${escapeHtml(v)}</td></tr>`).join("")}</table><p style="white-space:pre-wrap;background:#F8FAFC;border-radius:8px;padding:14px">${escapeHtml(m.message)}</p>`),
    text: `${rows.map(([k, v]) => `${k} : ${v}`).join("\n")}\n\n${m.message}`,
  };
}

// L'accusé de réception ne reprend pas le texte du visiteur, pour ne pas servir de relais de spam.
export function acknowledgementEmail(lang: "fr" | "en") {
  const subject = lang === "en" ? "Your message has been received" : "Votre message a bien été reçu";
  const text = lang === "en"
    ? "Hello,\n\nThank you for your message. It has reached me and I will reply as soon as possible.\n\nJustin MABIALA"
    : "Bonjour,\n\nMerci pour votre message. Il m'est bien parvenu et je vous répondrai dès que possible.\n\nJustin MABIALA";
  return { subject, text, html: layout(subject, text.split("\n\n").map((p) => `<p>${p}</p>`).join("")) };
}

export async function sendEmail(apiKey: string, mail: { from: string; to: string; subject: string; html: string; text: string; reply_to?: string }) {
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ ...mail, to: [mail.to] }),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) console.error("Resend", r.status, await r.text());
    return r.ok;
  } catch (error) {
    console.error("Resend", (error as Error).message);
    return false;
  }
}

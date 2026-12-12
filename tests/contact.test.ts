import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/contact/route";
import { invalidFields } from "@/lib/validations";
import { notificationEmail } from "@/lib/resend";

const rpc = vi.fn();
vi.mock("@supabase/supabase-js", () => ({ createClient: () => ({ rpc }) }));

const valid = { full_name: "Visiteur Test", email: "visiteur@example.com", subject: "Un site web", project_type: "website", budget: "", message: "Bonjour, j'ai un projet." };
const request = (body: unknown, headers: Record<string, string> = {}) =>
  new Request("http://localhost/api/contact", { method: "POST", headers: { "content-type": "application/json", host: "localhost", ...headers }, body: typeof body === "string" ? body : JSON.stringify(body) });
const send = (extra: object = {}, headers?: Record<string, string>) => POST(request({ ...valid, elapsed: 5000, ...extra }, headers));

let mails: { to: string[]; subject: string }[] = [];
beforeEach(() => {
  mails = [];
  rpc.mockReset().mockResolvedValue({ data: "ok", error: null });
  vi.stubEnv("SUPABASE_URL", "https://x.supabase.co");
  vi.stubEnv("SUPABASE_PUBLISHABLE_KEY", "k");
  vi.stubEnv("RESEND_API_KEY", "re_test");
  vi.stubEnv("CONTACT_EMAIL", "justin@example.com");
  vi.stubEnv("RESEND_FROM_EMAIL", "");
  vi.stubGlobal("fetch", vi.fn(async (_url, init) => { mails.push(JSON.parse(init.body)); return new Response("{}"); }));
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

describe("validation", () => {
  it("accepte une saisie correcte", () => expect(invalidFields(valid)).toEqual([]));
  it("signale chaque champ fautif", () => expect(invalidFields({ full_name: "a", email: "x", subject: "", project_type: "z", budget: "", message: "court" }).sort()).toEqual(["email", "full_name", "message", "project_type", "subject"]));
});

describe("POST /api/contact", () => {
  it("enregistre puis notifie, sans accusé tant qu'aucun domaine n'est configuré", async () => {
    expect((await send()).status).toBe(200);
    expect(rpc).toHaveBeenCalledOnce();
    expect(mails.map((m) => m.to[0])).toEqual(["justin@example.com"]);
  });
  it("envoie l'accusé avec un expéditeur vérifié", async () => {
    vi.stubEnv("RESEND_FROM_EMAIL", "contact@example.org");
    await send();
    expect(mails.map((m) => m.to[0])).toEqual(["justin@example.com", "visiteur@example.com"]);
  });
  it.each([{ website: "spam" }, { elapsed: 200 }, { elapsed: undefined }])("ignore en silence un robot %o", async (extra) => {
    expect((await send(extra)).status).toBe(200);
    expect(rpc).not.toHaveBeenCalled();
    expect(mails).toHaveLength(0);
  });
  it("refuse les champs invalides", async () => {
    const r = await send({ email: "non" });
    expect(r.status).toBe(400);
    expect((await r.json()).fields).toEqual(["email"]);
  });
  it("refuse une autre origine, un autre format et un corps illisible", async () => {
    expect((await send({}, { origin: "https://pirate.example" })).status).toBe(403);
    expect((await POST(request("a=1", { "content-type": "text/plain" }))).status).toBe(415);
    expect((await POST(request("{oups"))).status).toBe(400);
  });
  it("applique la limite de débit de la base", async () => {
    rpc.mockResolvedValue({ data: "rate_limited", error: null });
    expect((await send()).status).toBe(429);
    expect(mails).toHaveLength(0);
  });
  it("signale un échec si rien n'a abouti", async () => {
    rpc.mockResolvedValue({ data: null, error: { message: "panne" } });
    vi.stubEnv("RESEND_API_KEY", "");
    expect((await send()).status).toBe(502);
  });
});

describe("e-mail", () => {
  it("échappe le HTML saisi", () => {
    const html = notificationEmail({ ...valid, project_type: "website", message: "<img src=x onerror=alert(1)>" }).html;
    expect(html).not.toContain("<img src=x");
    expect(html).toContain("&lt;img");
  });
});

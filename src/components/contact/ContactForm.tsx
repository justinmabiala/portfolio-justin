"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Dictionary } from "@/content/ui";
import { invalidFields, projectTypes, type ContactField } from "@/lib/validations";

export function ContactForm({ lang, t }: { lang: string; t: Dictionary["form"] }) {
  const [errors, setErrors] = useState<ContactField[]>([]);
  const [state, setState] = useState<{ kind: "idle" | "sending" | "ok" | "ko"; text: string }>({ kind: "idle", text: "" });
  const [type, setType] = useState("");
  const opened = useRef(0);

  useEffect(() => {
    opened.current = Date.now();
    // Présélection depuis un bouton « Demander ce service » (?type=...)
    const sync = () => {
      const value = new URLSearchParams(window.location.search).get("type");
      if (value && (projectTypes as readonly string[]).includes(value)) setType(value);
    };
    sync();
    const onClick = () => setTimeout(sync, 100);
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const invalid = invalidFields(data);
    setErrors(invalid);
    if (invalid.length) {
      setState({ kind: "ko", text: t.errors.invalid });
      (form.elements.namedItem(invalid[0]) as HTMLElement | null)?.focus();
      return;
    }
    setState({ kind: "sending", text: t.sending });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, lang, elapsed: Date.now() - opened.current }),
      });
      const result = await response.json().catch(() => ({}));
      if (response.ok && result.ok) { form.reset(); setType(""); setState({ kind: "ok", text: t.success }); return; }
      if (result.fields) setErrors(result.fields);
      setState({ kind: "ko", text: response.status === 429 ? t.errors.rate : response.status === 400 ? t.errors.invalid : t.errors.failed });
    } catch { setState({ kind: "ko", text: t.errors.failed }); }
  }

  const field = (name: ContactField) => ({
    id: name, name,
    "aria-invalid": errors.includes(name),
    "aria-describedby": errors.includes(name) ? `${name}-error` : undefined,
    onChange: () => errors.includes(name) && setErrors(errors.filter((f) => f !== name)),
  });
  const error = (name: ContactField) => errors.includes(name) && <small className="error" id={`${name}-error`}>{t.errors[name]}</small>;

  return (
    <form className="form panel" onSubmit={submit} noValidate action="/api/contact" method="post">
      <h3>{t.title}</h3>
      <div className="row">
        <p><label htmlFor="full_name">{t.full_name}</label><input {...field("full_name")} autoComplete="name" maxLength={100} required />{error("full_name")}</p>
        <p><label htmlFor="email">{t.email}</label><input {...field("email")} type="email" autoComplete="email" maxLength={150} required />{error("email")}</p>
      </div>
      <p><label htmlFor="subject">{t.subject}</label><input {...field("subject")} maxLength={150} required />{error("subject")}</p>
      <div className="row">
        <p>
          <label htmlFor="project_type">{t.project_type}</label>
          <select {...field("project_type")} required value={type} onChange={(e) => { setType(e.target.value); setErrors(errors.filter((f) => f !== "project_type")); }}>
            <option value="" disabled>{t.choose}</option>
            {projectTypes.map((k) => <option key={k} value={k}>{t.types[k]}</option>)}
          </select>
          {error("project_type")}
        </p>
        <p><label htmlFor="budget">{t.budget}</label><input {...field("budget")} maxLength={60} />{error("budget")}</p>
      </div>
      <p><label htmlFor="message">{t.message}</label><textarea {...field("message")} rows={6} maxLength={3000} required />{error("message")}</p>
      <div className="trap" aria-hidden="true"><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <button className="btn btn-primary" type="submit" disabled={state.kind === "sending"}>{state.kind === "sending" ? t.sending : t.send}</button>
      <p className="muted small">{t.privacy}</p>
      <p role="status" aria-live="polite" className={`form-status ${state.kind}`}>{state.kind === "sending" ? "" : state.text}</p>
    </form>
  );
}

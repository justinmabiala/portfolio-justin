"use client";
import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import type { Resource } from "@/lib/admin/resources";
import { saveRecord, type SaveState } from "@/app/admin/actions";

export function Submit({ children, className = "btn btn-primary", confirm }: { children: React.ReactNode; className?: string; confirm?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={className} disabled={pending} onClick={(e) => { if (confirm && !window.confirm(confirm)) e.preventDefault(); }}>
      {pending ? "Patientez…" : children}
    </button>
  );
}

type Row = Record<string, unknown>;

export function RecordForm({ resourceKey, resource, id, row }: { resourceKey: string; resource: Resource; id: string; row: Row }) {
  const [state, action] = useActionState<SaveState, FormData>(saveRecord.bind(null, resourceKey, id), { errors: [] });
  const text = (v: unknown) => (v === null || v === undefined ? "" : String(v));
  return (
    // La saisie est conservée en cas d'erreur de validation.
    <form action={action} className="panel admin-form" onReset={(e) => e.preventDefault()}>
      {state.errors.length > 0 && <ul className="alert ko" role="alert">{state.errors.map((e) => <li key={e}>{e}</li>)}</ul>}
      {resource.fields.map((f) => {
        const value = row[f.name];
        const help = f.help && <small className="muted">{f.help}</small>;
        if (f.type === "localized" || f.type === "localizedArea") {
          const v = (value ?? {}) as { fr?: string; en?: string };
          return (
            <fieldset key={f.name} className="row">
              <legend>{f.label}</legend>
              {(["fr", "en"] as const).map((lang) => (
                <label key={lang}>{lang === "fr" ? "Français" : "English"}
                  {f.type === "localizedArea"
                    ? <textarea name={`${f.name}.${lang}`} defaultValue={v[lang]} rows={4} />
                    : <input name={`${f.name}.${lang}`} defaultValue={v[lang]} required={f.required && lang === "fr"} />}
                </label>
              ))}
              {help}
            </fieldset>
          );
        }
        if (f.type === "checks") return (
          <fieldset key={f.name} className="checks"><legend>{f.label}</legend>
            {f.options!.map(([k, label]) => <label key={k}><input type="checkbox" name={f.name} value={k} defaultChecked={(value as string[] | undefined)?.includes(k)} />{label}</label>)}
          </fieldset>
        );
        if (f.type === "boolean") return <label key={f.name} className="check"><input type="checkbox" name={f.name} defaultChecked={Boolean(value)} />{f.label}</label>;
        return (
          <label key={f.name}>{f.label}
            {f.type === "select"
              ? <select name={f.name} defaultValue={text(value)} required={f.required}>{f.options!.map(([k, label]) => <option key={k} value={k}>{label}</option>)}</select>
              : f.type === "textarea"
                ? <textarea name={f.name} defaultValue={text(value)} rows={4} />
                : <input name={f.name} type={f.type === "number" ? "number" : f.type === "date" ? "date" : "text"} required={f.required}
                    defaultValue={Array.isArray(value) ? value.join(", ") : text(value)} />}
            {help}
          </label>
        );
      })}
      <div className="actions"><Submit>Enregistrer</Submit><Link className="btn btn-ghost" href={`/admin/${resourceKey}`}>Annuler</Link></div>
    </form>
  );
}

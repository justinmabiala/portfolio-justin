import Link from "next/link";
import { login } from "../actions";
import { Submit } from "@/components/admin/forms";

const errors: Record<string, string> = {
  credentials: "Adresse e-mail ou mot de passe incorrect.",
  forbidden: "Ce compte n'a pas les droits d'administration.",
  config: "Supabase n'est pas configuré sur cet environnement.",
};

export default async function Login({ searchParams }: PageProps<"/admin/login">) {
  const { error } = await searchParams;
  return (
    <main className="login">
      <form action={login} className="panel form">
        <h1>Administration</h1>
        {typeof error === "string" && errors[error] && <p className="alert ko" role="alert">{errors[error]}</p>}
        <p><label htmlFor="email">Adresse e-mail</label><input id="email" name="email" type="email" autoComplete="username" required /></p>
        <p><label htmlFor="password">Mot de passe</label><input id="password" name="password" type="password" autoComplete="current-password" required /></p>
        <Submit>Se connecter</Submit>
        <Link href="/">Retour au site</Link>
      </form>
    </main>
  );
}

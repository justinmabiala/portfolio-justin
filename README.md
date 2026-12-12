# Portfolio de Justin MABIALA

Site bilingue (français à la racine, anglais sous `/en`) construit avec Next.js 16, TypeScript, Supabase (PostgreSQL), Resend et Vercel.

- Site public : pages d'accueil, À propos, Projets (études de cas), Contact.
- Espace d'administration : `/admin` (projets, compétences, expériences, formations, certifications, profil public, messages).
- Formulaire de contact : enregistrement dans Supabase, notification par Resend, accusé de réception si un domaine est vérifié.

## Installation

    npm install
    cp .env.example .env.local   # puis renseigner les variables
    npm run dev

Contrôles : `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`.

## Variables d'environnement

| Variable | Rôle |
|---|---|
| `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` | Accès Supabase. La clé publique est protégée par les règles RLS. La clé `service_role` n'est jamais utilisée. |
| `RESEND_API_KEY` | Envoi des e-mails (serveur uniquement). |
| `CONTACT_EMAIL` | Adresse qui reçoit les messages. |
| `RESEND_FROM_EMAIL` | Expéditeur sur un domaine vérifié dans Resend. Vide : `onboarding@resend.dev`, qui ne livre qu'à l'adresse du compte Resend, sans accusé de réception. |
| `NEXT_PUBLIC_SITE_URL` | URL publique (liens canoniques, sitemap). |

## Base de données

Les migrations sont dans `supabase/migrations/` (à appliquer dans l'ordre, déjà appliquées au projet `justinmabiala`). Les contenus publiés sont lisibles par tous ; tout le reste exige un compte présent dans la table `admins`. Les messages ne sont jamais lisibles publiquement : les visiteurs passent par la fonction `submit_message`, qui limite le débit (3 messages par e-mail et par heure, 5 par adresse IP en 10 minutes, 30 par heure au total).
Le contenu initial vient de `src/content/seed.ts` ; `npm run seed:sql` régénère la migration de données.

## Créer le premier administrateur

1. Supabase, **Authentication > Users > Add user** : e-mail et mot de passe, avec « Auto confirm user ».
2. Désactivez les inscriptions publiques : **Authentication > Sign In / Providers > Allow new users to sign up : désactivé**.
3. Dans **SQL Editor** :

       insert into public.admins (user_id) select id from auth.users where email = 'VOTRE_EMAIL';

4. Connectez-vous sur `/admin`.

## Ajouter vos fichiers

| Contenu | Chemin |
|---|---|
| Photo de profil | `public/images/Profil.jpg` (ou `.png`, `.webp`) |
| CV | `public/documents/CV.pdf` |
| Captures de projet | `public/images/…`, puis le chemin dans /admin |

Le dépôt est public : retirez des fichiers toute information privée (numéro d'identité, date de naissance, adresse). Sans photo ou CV, l'emplacement ou le bouton correspondant reste neutre ou masqué.

## Déploiement (Vercel)

Le projet `justinmabiala` est lié à ce dépôt. Chaque branche produit une préversion ; la branche `main` produit la production. Renseignez les variables ci-dessus dans **Settings > Environment Variables**.

## Maintenance

- Contenus : `/admin`. Les pages se mettent à jour d'elles-mêmes sous 5 minutes.
- Messages : `/admin/messages`.
- Certifications : deux brouillons (IBM SkillsBuild, FORCE-N) existent, non publiés. Vérifiez-les, joignez le justificatif, puis publiez-les. N'indiquez « Obtenue » que pour une certification réellement obtenue.
- Les avertissements Supabase « fonction SECURITY DEFINER exécutable par anon » sur `submit_message` et « RLS sans politique » sur `admins` sont voulus.

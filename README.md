# Portfolio de Justin MABIALA

Site statique (HTML5, CSS3, JavaScript) avec une fonction serveur pour le formulaire de contact.

## Ajouter vos fichiers (sans toucher au code)
Les noms doivent être exacts, majuscules comprises.

| Contenu | Chemin |
|---|---|
| Photo de profil | `images/Profil.jpg` |
| Certificats | `images/certificat-1.jpg`, `images/certificat-2.jpg`, `images/certificat-3.jpg` |
| CV | `documents/CV.pdf` |

Depuis GitHub : ouvrir le dossier, **Add file > Upload files**, déposer le fichier, **Commit changes**.

Le dépôt est public : retirez du CV et des certificats les informations privées (numéro d'identité, date de naissance, adresse).

## Modifier le contenu
- Coordonnées : `js/config.js`
- Textes, compétences, services, projets : `index.html`
- Couleurs : début de `css/style.css`

## Travailler sous Windows (VS Code)
    git clone https://github.com/justinmabiala/portfolio-justin.git "D:\FREELANCE\02-PROJETS-PERSONNELS\justin-mabiala-portfolio"

Ouvrir le dossier dans VS Code. Après une modification :

    git add .
    git commit -m "Mise à jour"
    git push

L'extension Live Server permet de voir le site en local. Le formulaire, lui, ne fonctionne que sur Vercel (ou avec `vercel dev`).

## Formulaire de contact
`api/contact.js` enregistre le message dans Supabase (table `contact_messages`, voir `supabase/schema.sql`) puis l'envoie par Resend. Les variables sont listées dans `.env.example`.

Sans domaine vérifié dans Resend, les e-mails partent de `onboarding@resend.dev` et ne peuvent arriver qu'à l'adresse du compte Resend.

Les messages se lisent dans Supabase : **Table Editor > contact_messages**.

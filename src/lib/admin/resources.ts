export type FieldType = "text" | "textarea" | "localized" | "localizedArea" | "tags" | "checks" | "number" | "boolean" | "select" | "date" | "url" | "image";
export type Field = { name: string; label: string; type: FieldType; required?: boolean; options?: [string, string][]; help?: string };
export type Resource = { table: string; label: string; one: string; title: string; filter?: string; fields: Field[] };

const publication: Field[] = [
  { name: "sort_order", label: "Ordre d'affichage", type: "number", help: "Les plus petits nombres apparaissent en premier." },
  { name: "published", label: "Publié sur le site", type: "boolean" },
];
const categories: [string, string][] = [["web", "Applications web"], ["management", "Applications de gestion"], ["mobile", "Développement mobile"], ["database", "Bases de données"], ["academic", "Projets académiques"]];

export const resources: Record<string, Resource> = {
  projects: { table: "projects", label: "Projets", one: "projet", title: "name", fields: [
    { name: "name", label: "Nom", type: "localized", required: true },
    { name: "slug", label: "Adresse de la page", type: "text", required: true, help: "Minuscules, chiffres et tirets. Ex. : gestion-stock" },
    { name: "categories", label: "Catégories", type: "checks", options: categories },
    { name: "context", label: "Contexte", type: "localized" },
    { name: "summary", label: "Description", type: "localizedArea" },
    { name: "problem", label: "Problème à résoudre", type: "localizedArea" },
    { name: "solution", label: "Solution proposée", type: "localizedArea" },
    { name: "features", label: "Fonctionnalités", type: "localizedArea", help: "Une par ligne." },
    { name: "technologies", label: "Technologies", type: "tags", help: "Séparées par des virgules." },
    { name: "role", label: "Mon rôle", type: "localizedArea" },
    { name: "status", label: "État réel du projet", type: "localized" },
    { name: "image_url", label: "Capture d'écran", type: "image", help: "/images/nom.png (fichier déposé dans public/images) ou adresse Supabase Storage." },
    { name: "repo_url", label: "Lien GitHub", type: "url" },
    { name: "demo_url", label: "Lien de démonstration", type: "url" },
    ...publication,
  ] },
  skills: { table: "skills", label: "Compétences", one: "compétence", title: "name", filter: "category", fields: [
    { name: "name", label: "Nom", type: "localized", required: true },
    { name: "category", label: "Catégorie", type: "select", required: true, options: [["web", "Développement web"], ["tools", "Technologies et outils"], ["management", "Gestion informatique"], ["office", "Bureautique"], ["learning", "En cours d'apprentissage"]] },
    { name: "description", label: "Description courte", type: "localized" },
    ...publication,
  ] },
  experiences: { table: "experiences", label: "Expériences", one: "expérience", title: "role", fields: [
    { name: "role", label: "Fonction", type: "localized", required: true },
    { name: "organization", label: "Organisation", type: "text", required: true },
    { name: "period", label: "Période", type: "localized" },
    { name: "description", label: "Responsabilités", type: "localizedArea", help: "Uniquement des responsabilités réellement exercées." },
    ...publication,
  ] },
  educations: { table: "educations", label: "Formations", one: "formation", title: "degree", fields: [
    { name: "degree", label: "Diplôme", type: "localized", required: true },
    { name: "institution", label: "Établissement", type: "text" },
    { name: "period", label: "Période", type: "text" },
    { name: "mention", label: "Mention", type: "localized" },
    ...publication,
  ] },
  certifications: { table: "certifications", label: "Certifications", one: "certification", title: "name", filter: "status", fields: [
    { name: "name", label: "Intitulé", type: "localized", required: true },
    { name: "issuer", label: "Organisme", type: "text" },
    { name: "issued_on", label: "Date d'obtention", type: "date" },
    { name: "status", label: "État", type: "select", required: true, options: [["in_progress", "En cours"], ["obtained", "Obtenue"]] },
    { name: "credential_url", label: "Lien de vérification", type: "url" },
    { name: "image_url", label: "Image du certificat", type: "image", help: "Retirez les informations privées avant de publier." },
    ...publication,
  ] },
  profiles: { table: "profiles", label: "Profil public", one: "profil", title: "display_name", fields: [
    { name: "full_name", label: "Nom complet", type: "text", required: true },
    { name: "display_name", label: "Nom affiché", type: "text", required: true },
    { name: "headline", label: "Titre professionnel", type: "text" },
    { name: "bio", label: "Présentation", type: "localizedArea" },
    { name: "location", label: "Localisation", type: "text" },
    { name: "email", label: "E-mail professionnel (public)", type: "text" },
    { name: "phone", label: "Téléphone (public)", type: "text" },
    { name: "whatsapp", label: "WhatsApp, chiffres seuls", type: "text" },
    { name: "linkedin", label: "LinkedIn", type: "url" },
    { name: "github", label: "GitHub", type: "url" },
    { name: "facebook", label: "Facebook", type: "url" },
    { name: "available", label: "Disponible pour de nouvelles opportunités", type: "boolean" },
    ...publication,
  ] },
};
export const getResource = (key: string) => (Object.hasOwn(resources, key) ? resources[key] : undefined);

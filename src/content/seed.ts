/**
 * Contenu initial, limité aux informations fournies et vérifiées.
 * Un champ vide n'est pas affiché : complétez-le dans /admin.
 * Après modification : `npm run seed:sql`.
 */
import type { Project, Skill, Experience, Education, Certification } from "./types.ts";

const l = (fr: string, en: string) => ({ fr, en });
const none = l("", "");
const tbc = l("État à préciser", "Status to be confirmed");
const base = { problem: none, solution: none, features: none, technologies: [] as string[], role: none, status: tbc, image_url: "", repo_url: "", demo_url: "" };

export const projects: Project[] = [
  {
    ...base,
    slug: "etat-civil-actes-de-deces",
    name: l("Gestion sécurisée des actes de décès et d'état civil", "Secure death certificate and civil registry management"),
    categories: ["web", "management", "database", "academic"],
    context: l("Bureau d'état civil de la commune de Kalamu, Boma", "Civil registry office, Kalamu commune, Boma"),
    summary: l("Application de gestion des actes de décès et d'état civil, pensée pour un bureau communal.", "An application to manage death certificates and civil records for a municipal office."),
    problem: l("Gérer de façon sécurisée les actes de décès et les données d'état civil d'un bureau communal.", "Managing a municipal office's death certificates and civil records securely."),
    solution: l("Une application web adossée à une base de données relationnelle.", "A web application backed by a relational database."),
    technologies: ["PHP", "HTML", "CSS", "MySQL", "WampServer"],
    status: l("Projet académique", "Academic project"),
  },
  {
    ...base,
    slug: "demandes-documents-administratifs",
    name: l("Gestion des demandes de documents administratifs", "Administrative document request management"),
    categories: ["management"],
    context: l("Digitalisation des demandes de documents académiques", "Digitising academic document requests"),
    summary: l("Système de gestion des demandes de documents, dans une démarche de digitalisation.", "A system to manage document requests as part of a digitisation effort."),
    problem: l("Faire passer les demandes de documents académiques à un traitement numérique.", "Moving academic document requests to a digital process."),
  },
  {
    ...base,
    slug: "dossiers-patients",
    name: l("Gestion des dossiers des patients", "Patient records management"),
    categories: ["management"],
    context: l("Projet destiné à une structure médicale", "Project intended for a medical facility"),
    summary: l("Application de gestion des dossiers des patients.", "An application to manage patient records."),
  },
  {
    ...base,
    slug: "congoshop",
    name: l("CongoShop", "CongoShop"),
    categories: ["web"],
    context: l("Commerce électronique", "E-commerce"),
    summary: l("Projet de commerce électronique.", "An e-commerce project."),
  },
  {
    ...base,
    slug: "stockpro-offline",
    name: l("StockPro Offline", "StockPro Offline"),
    categories: ["web", "management", "mobile"],
    context: l("Gestion de stock avec approche PWA", "Stock management with a PWA approach"),
    summary: l("Application de gestion de stock, conçue selon une approche PWA (application web installable).", "A stock management application following a PWA (installable web app) approach."),
  },
  {
    ...base,
    slug: "eventpass",
    name: l("EventPass", "EventPass"),
    categories: ["management"],
    context: l("Invitations et événements", "Invitations and events"),
    summary: l("Projet de gestion d'invitations et d'événements.", "A project to manage invitations and events."),
  },
  {
    ...base,
    slug: "portfolio-professionnel",
    name: l("Portfolio professionnel", "Professional portfolio"),
    categories: ["web", "database"],
    context: l("Ce site", "This website"),
    summary: l("Site bilingue avec études de cas, espace d'administration et formulaire de contact.", "Bilingual website with case studies, an admin area and a contact form."),
    solution: l("Application Next.js, données dans Supabase, e-mails par Resend, hébergement sur Vercel.", "Next.js application, data in Supabase, email via Resend, hosted on Vercel."),
    features: l("Versions française et anglaise\nThèmes clair et sombre\nEspace d'administration\nFormulaire de contact", "French and English versions\nLight and dark themes\nAdmin area\nContact form"),
    technologies: ["Next.js", "TypeScript", "React", "Supabase", "PostgreSQL", "Resend", "Vercel"],
    status: l("Projet personnel", "Personal project"),
    repo_url: "https://github.com/justinmabiala/portfolio-justin",
  },
];

const s = (category: Skill["category"], name: string | [string, string], fr: string, en: string): Skill => ({
  category,
  name: typeof name === "string" ? l(name, name) : l(...name),
  description: l(fr, en),
});

export const skills: Skill[] = [
  s("web", "HTML", "Structure sémantique des pages", "Semantic page structure"),
  s("web", "CSS", "Mise en page et interfaces adaptatives", "Layout and responsive interfaces"),
  s("web", "JavaScript", "Interactions côté navigateur", "Browser-side interactions"),
  s("web", "PHP", "Traitements côté serveur", "Server-side processing"),
  s("web", "Java", "Programmation orientée objet", "Object-oriented programming"),
  s("web", "MySQL", "Bases de données relationnelles", "Relational databases"),
  s("tools", "Git", "Suivi des versions", "Version control"),
  s("tools", "GitHub", "Hébergement et partage du code", "Code hosting and sharing"),
  s("tools", "VS Code", "Édition du code", "Code editing"),
  s("tools", "Android Studio", "Environnement de développement mobile", "Mobile development environment"),
  s("tools", "XAMPP", "Serveur local de développement", "Local development server"),
  s("tools", "WampServer", "Serveur local sous Windows", "Local server on Windows"),
  s("management", ["Analyse des besoins", "Requirements analysis"], "Comprendre le travail avant de choisir l'outil", "Understanding the work before choosing the tool"),
  s("management", ["Modélisation UML", "UML modelling"], "Décrire un système avant de le construire", "Describing a system before building it"),
  s("management", ["Conception de bases de données", "Database design"], "Organiser des données fiables et cohérentes", "Organising reliable, consistent data"),
  s("management", ["Systèmes de gestion", "Management systems"], "Outils pour suivre une activité", "Tools to run an activity"),
  s("management", ["Maintenance informatique", "IT maintenance"], "Diagnostic et remise en service", "Troubleshooting and repair"),
  s("management", ["Réseaux et cybersécurité", "Networks and cybersecurity"], "Connectivité et bonnes pratiques de protection", "Connectivity and protection practices"),
  s("office", "Microsoft Word", "Documents professionnels", "Professional documents"),
  s("office", "Excel", "Tableaux et calculs", "Spreadsheets and calculations"),
  s("office", "PowerPoint", "Présentations", "Presentations"),
  s("office", "Access", "Bases de données bureautiques", "Desktop databases"),
  s("learning", "React", "Interfaces par composants", "Component-based interfaces"),
  s("learning", "Next.js", "Applications web avec React", "Web applications with React"),
  s("learning", "TypeScript", "JavaScript typé", "Typed JavaScript"),
  s("learning", "Flutter / Dart", "Applications mobiles", "Mobile applications"),
];

const x = (role: [string, string], organization: string, period: [string, string]): Experience => ({ role: l(...role), organization, period: l(...period), description: none });

export const experiences: Experience[] = [
  x(["Assistant pédagogique et chargé de cours", "Teaching assistant and lecturer"], "ISTP/Tshela", ["Depuis novembre 2025", "Since November 2025"]),
  x(["Chargé commercial et marketing", "Sales and marketing officer"], "RÉDACVISION GLOBAL", ["Depuis septembre 2025", "Since September 2025"]),
  x(["Stagiaire", "Intern"], "CNSS Kongo-Central II", ["Stages en 2023 et 2025", "Internships in 2023 and 2025"]),
  x(["Facilitateur", "Facilitator"], "CENI Boma", ["Décembre 2023", "December 2023"]),
  x(["Technicien informatique", "IT technician"], "Centre de vote", ["Décembre 2023", "December 2023"]),
  x(["Expérience professionnelle", "Work experience"], "DADA Dépôt", ["Mars 2022 – décembre 2024", "March 2022 – December 2024"]),
];

export const educations: Education[] = [
  { degree: l("Licence en Sciences Informatiques, orientation Informatique de Gestion", "Bachelor's degree (Licence) in Computer Science, Management Information Systems"), institution: "Université de l'Alliance Chrétienne (UAC)", period: "2023–2025", mention: l("Distinction", "Distinction") },
  { degree: l("Graduat en Gestion Informatique", "Graduat (three-year degree) in IT Management"), institution: "", period: "2020–2023", mention: none },
];

// Aucune certification publiée sans vérification : ajoutez-les dans /admin.
export const certifications: Certification[] = [];

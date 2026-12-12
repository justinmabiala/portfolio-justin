/**
 * Configuration centrale du profil. Une valeur vide masque l'élément sur le site.
 * Ces valeurs servent de secours : la table `profiles` (modifiable dans /admin) est prioritaire.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://justinmabiala.vercel.app").replace(/\/$/, "");

export const profileDefaults = {
  full_name: "Justin MABIALA MABIALA",
  display_name: "Justin MABIALA",
  headline: "Web Developer | Informaticien Gestionnaire | Analyste-Programmeur",
  bio: {
    fr: "Je suis un professionnel de l'informatique spécialisé dans les solutions numériques, le développement d'applications web, les systèmes de gestion et l'accompagnement informatique.",
    en: "I am an IT professional focused on digital solutions, web application development, management information systems and IT support.",
  },
  location: "Boma, RD Congo",
  email: "", // À COMPLÉTER : adresse e-mail professionnelle
  phone: "+243892215656",
  whatsapp: "243892215656", // sans le signe +
  linkedin: "https://www.linkedin.com/in/justinmabialamabiala",
  github: "https://github.com/justinmabiala",
  facebook: "https://www.facebook.com/justin.mabiala.756",
  available: true,
};
export type Profile = typeof profileDefaults;

export type L = { fr: string; en: string };

export type Project = {
  slug: string;
  name: L;
  categories: string[];
  context: L;
  summary: L;
  problem: L;
  solution: L;
  features: L; // une fonctionnalité par ligne
  technologies: string[];
  role: L;
  status: L;
  image_url: string;
  repo_url: string;
  demo_url: string;
};
export type Skill = { category: "web" | "tools" | "management" | "office" | "learning"; name: L; description: L };
export type Experience = { role: L; organization: string; period: L; description: L };
export type Education = { degree: L; institution: string; period: string; mention: L };
export type Certification = { name: L; issuer: string; issued_on: string | null; status: "obtained" | "in_progress"; credential_url: string; image_url: string };

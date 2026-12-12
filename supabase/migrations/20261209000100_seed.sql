-- Généré par `npm run seed:sql` : n'insère que dans les tables vides.
insert into public.profiles (full_name, display_name, headline, bio, location, email, phone, whatsapp, linkedin, github, facebook, available, published, sort_order)
select * from (values
  ('Justin MABIALA MABIALA', 'Justin MABIALA', 'Web Developer | Informaticien Gestionnaire | Analyste-Programmeur', '{"fr":"Je suis un professionnel de l''informatique spécialisé dans les solutions numériques, le développement d''applications web, les systèmes de gestion et l''accompagnement informatique.","en":"I am an IT professional focused on digital solutions, web application development, management information systems and IT support."}'::jsonb, 'Boma, RD Congo', '', '+243892215656', '243892215656', 'https://www.linkedin.com/in/justinmabialamabiala', 'https://github.com/justinmabiala', 'https://www.facebook.com/justin.mabiala.756', true, true, 10)
) as v
where not exists (select 1 from public.profiles);

insert into public.projects (problem, solution, features, technologies, role, status, image_url, repo_url, demo_url, slug, name, categories, context, summary, published, sort_order)
select * from (values
  ('{"fr":"Gérer de façon sécurisée les actes de décès et les données d''état civil d''un bureau communal.","en":"Managing a municipal office''s death certificates and civil records securely."}'::jsonb, '{"fr":"Une application web adossée à une base de données relationnelle.","en":"A web application backed by a relational database."}'::jsonb, '{"fr":"","en":""}'::jsonb, array['PHP','HTML','CSS','MySQL','WampServer']::text[], '{"fr":"","en":""}'::jsonb, '{"fr":"Projet académique","en":"Academic project"}'::jsonb, '', '', '', 'etat-civil-actes-de-deces', '{"fr":"Gestion sécurisée des actes de décès et d''état civil","en":"Secure death certificate and civil registry management"}'::jsonb, array['web','management','database','academic']::text[], '{"fr":"Bureau d''état civil de la commune de Kalamu, Boma","en":"Civil registry office, Kalamu commune, Boma"}'::jsonb, '{"fr":"Application de gestion des actes de décès et d''état civil, pensée pour un bureau communal.","en":"An application to manage death certificates and civil records for a municipal office."}'::jsonb, true, 10),
  ('{"fr":"Faire passer les demandes de documents académiques à un traitement numérique.","en":"Moving academic document requests to a digital process."}'::jsonb, '{"fr":"","en":""}'::jsonb, '{"fr":"","en":""}'::jsonb, array[]::text[], '{"fr":"","en":""}'::jsonb, '{"fr":"État à préciser","en":"Status to be confirmed"}'::jsonb, '', '', '', 'demandes-documents-administratifs', '{"fr":"Gestion des demandes de documents administratifs","en":"Administrative document request management"}'::jsonb, array['management']::text[], '{"fr":"Digitalisation des demandes de documents académiques","en":"Digitising academic document requests"}'::jsonb, '{"fr":"Système de gestion des demandes de documents, dans une démarche de digitalisation.","en":"A system to manage document requests as part of a digitisation effort."}'::jsonb, true, 20),
  ('{"fr":"","en":""}'::jsonb, '{"fr":"","en":""}'::jsonb, '{"fr":"","en":""}'::jsonb, array[]::text[], '{"fr":"","en":""}'::jsonb, '{"fr":"État à préciser","en":"Status to be confirmed"}'::jsonb, '', '', '', 'dossiers-patients', '{"fr":"Gestion des dossiers des patients","en":"Patient records management"}'::jsonb, array['management']::text[], '{"fr":"Projet destiné à une structure médicale","en":"Project intended for a medical facility"}'::jsonb, '{"fr":"Application de gestion des dossiers des patients.","en":"An application to manage patient records."}'::jsonb, true, 30),
  ('{"fr":"","en":""}'::jsonb, '{"fr":"","en":""}'::jsonb, '{"fr":"","en":""}'::jsonb, array[]::text[], '{"fr":"","en":""}'::jsonb, '{"fr":"État à préciser","en":"Status to be confirmed"}'::jsonb, '', '', '', 'congoshop', '{"fr":"CongoShop","en":"CongoShop"}'::jsonb, array['web']::text[], '{"fr":"Commerce électronique","en":"E-commerce"}'::jsonb, '{"fr":"Projet de commerce électronique.","en":"An e-commerce project."}'::jsonb, true, 40),
  ('{"fr":"","en":""}'::jsonb, '{"fr":"","en":""}'::jsonb, '{"fr":"","en":""}'::jsonb, array[]::text[], '{"fr":"","en":""}'::jsonb, '{"fr":"État à préciser","en":"Status to be confirmed"}'::jsonb, '', '', '', 'stockpro-offline', '{"fr":"StockPro Offline","en":"StockPro Offline"}'::jsonb, array['web','management','mobile']::text[], '{"fr":"Gestion de stock avec approche PWA","en":"Stock management with a PWA approach"}'::jsonb, '{"fr":"Application de gestion de stock, conçue selon une approche PWA (application web installable).","en":"A stock management application following a PWA (installable web app) approach."}'::jsonb, true, 50),
  ('{"fr":"","en":""}'::jsonb, '{"fr":"","en":""}'::jsonb, '{"fr":"","en":""}'::jsonb, array[]::text[], '{"fr":"","en":""}'::jsonb, '{"fr":"État à préciser","en":"Status to be confirmed"}'::jsonb, '', '', '', 'eventpass', '{"fr":"EventPass","en":"EventPass"}'::jsonb, array['management']::text[], '{"fr":"Invitations et événements","en":"Invitations and events"}'::jsonb, '{"fr":"Projet de gestion d''invitations et d''événements.","en":"A project to manage invitations and events."}'::jsonb, true, 60),
  ('{"fr":"","en":""}'::jsonb, '{"fr":"Application Next.js, données dans Supabase, e-mails par Resend, hébergement sur Vercel.","en":"Next.js application, data in Supabase, email via Resend, hosted on Vercel."}'::jsonb, '{"fr":"Versions française et anglaise\nThèmes clair et sombre\nEspace d''administration\nFormulaire de contact","en":"French and English versions\nLight and dark themes\nAdmin area\nContact form"}'::jsonb, array['Next.js','TypeScript','React','Supabase','PostgreSQL','Resend','Vercel']::text[], '{"fr":"","en":""}'::jsonb, '{"fr":"Projet personnel","en":"Personal project"}'::jsonb, '', 'https://github.com/justinmabiala/portfolio-justin', '', 'portfolio-professionnel', '{"fr":"Portfolio professionnel","en":"Professional portfolio"}'::jsonb, array['web','database']::text[], '{"fr":"Ce site","en":"This website"}'::jsonb, '{"fr":"Site bilingue avec études de cas, espace d''administration et formulaire de contact.","en":"Bilingual website with case studies, an admin area and a contact form."}'::jsonb, true, 70)
) as v
where not exists (select 1 from public.projects);

insert into public.skills (category, name, description, published, sort_order)
select * from (values
  ('web', '{"fr":"HTML","en":"HTML"}'::jsonb, '{"fr":"Structure sémantique des pages","en":"Semantic page structure"}'::jsonb, true, 10),
  ('web', '{"fr":"CSS","en":"CSS"}'::jsonb, '{"fr":"Mise en page et interfaces adaptatives","en":"Layout and responsive interfaces"}'::jsonb, true, 20),
  ('web', '{"fr":"JavaScript","en":"JavaScript"}'::jsonb, '{"fr":"Interactions côté navigateur","en":"Browser-side interactions"}'::jsonb, true, 30),
  ('web', '{"fr":"PHP","en":"PHP"}'::jsonb, '{"fr":"Traitements côté serveur","en":"Server-side processing"}'::jsonb, true, 40),
  ('web', '{"fr":"Java","en":"Java"}'::jsonb, '{"fr":"Programmation orientée objet","en":"Object-oriented programming"}'::jsonb, true, 50),
  ('web', '{"fr":"MySQL","en":"MySQL"}'::jsonb, '{"fr":"Bases de données relationnelles","en":"Relational databases"}'::jsonb, true, 60),
  ('tools', '{"fr":"Git","en":"Git"}'::jsonb, '{"fr":"Suivi des versions","en":"Version control"}'::jsonb, true, 70),
  ('tools', '{"fr":"GitHub","en":"GitHub"}'::jsonb, '{"fr":"Hébergement et partage du code","en":"Code hosting and sharing"}'::jsonb, true, 80),
  ('tools', '{"fr":"VS Code","en":"VS Code"}'::jsonb, '{"fr":"Édition du code","en":"Code editing"}'::jsonb, true, 90),
  ('tools', '{"fr":"Android Studio","en":"Android Studio"}'::jsonb, '{"fr":"Environnement de développement mobile","en":"Mobile development environment"}'::jsonb, true, 100),
  ('tools', '{"fr":"XAMPP","en":"XAMPP"}'::jsonb, '{"fr":"Serveur local de développement","en":"Local development server"}'::jsonb, true, 110),
  ('tools', '{"fr":"WampServer","en":"WampServer"}'::jsonb, '{"fr":"Serveur local sous Windows","en":"Local server on Windows"}'::jsonb, true, 120),
  ('management', '{"fr":"Analyse des besoins","en":"Requirements analysis"}'::jsonb, '{"fr":"Comprendre le travail avant de choisir l''outil","en":"Understanding the work before choosing the tool"}'::jsonb, true, 130),
  ('management', '{"fr":"Modélisation UML","en":"UML modelling"}'::jsonb, '{"fr":"Décrire un système avant de le construire","en":"Describing a system before building it"}'::jsonb, true, 140),
  ('management', '{"fr":"Conception de bases de données","en":"Database design"}'::jsonb, '{"fr":"Organiser des données fiables et cohérentes","en":"Organising reliable, consistent data"}'::jsonb, true, 150),
  ('management', '{"fr":"Systèmes de gestion","en":"Management systems"}'::jsonb, '{"fr":"Outils pour suivre une activité","en":"Tools to run an activity"}'::jsonb, true, 160),
  ('management', '{"fr":"Maintenance informatique","en":"IT maintenance"}'::jsonb, '{"fr":"Diagnostic et remise en service","en":"Troubleshooting and repair"}'::jsonb, true, 170),
  ('management', '{"fr":"Réseaux et cybersécurité","en":"Networks and cybersecurity"}'::jsonb, '{"fr":"Connectivité et bonnes pratiques de protection","en":"Connectivity and protection practices"}'::jsonb, true, 180),
  ('office', '{"fr":"Microsoft Word","en":"Microsoft Word"}'::jsonb, '{"fr":"Documents professionnels","en":"Professional documents"}'::jsonb, true, 190),
  ('office', '{"fr":"Excel","en":"Excel"}'::jsonb, '{"fr":"Tableaux et calculs","en":"Spreadsheets and calculations"}'::jsonb, true, 200),
  ('office', '{"fr":"PowerPoint","en":"PowerPoint"}'::jsonb, '{"fr":"Présentations","en":"Presentations"}'::jsonb, true, 210),
  ('office', '{"fr":"Access","en":"Access"}'::jsonb, '{"fr":"Bases de données bureautiques","en":"Desktop databases"}'::jsonb, true, 220),
  ('learning', '{"fr":"React","en":"React"}'::jsonb, '{"fr":"Interfaces par composants","en":"Component-based interfaces"}'::jsonb, true, 230),
  ('learning', '{"fr":"Next.js","en":"Next.js"}'::jsonb, '{"fr":"Applications web avec React","en":"Web applications with React"}'::jsonb, true, 240),
  ('learning', '{"fr":"TypeScript","en":"TypeScript"}'::jsonb, '{"fr":"JavaScript typé","en":"Typed JavaScript"}'::jsonb, true, 250),
  ('learning', '{"fr":"Flutter / Dart","en":"Flutter / Dart"}'::jsonb, '{"fr":"Applications mobiles","en":"Mobile applications"}'::jsonb, true, 260)
) as v
where not exists (select 1 from public.skills);

insert into public.experiences (role, organization, period, description, published, sort_order)
select * from (values
  ('{"fr":"Assistant pédagogique et chargé de cours","en":"Teaching assistant and lecturer"}'::jsonb, 'ISTP/Tshela', '{"fr":"Depuis novembre 2025","en":"Since November 2025"}'::jsonb, '{"fr":"","en":""}'::jsonb, true, 10),
  ('{"fr":"Chargé commercial et marketing","en":"Sales and marketing officer"}'::jsonb, 'RÉDACVISION GLOBAL', '{"fr":"Depuis septembre 2025","en":"Since September 2025"}'::jsonb, '{"fr":"","en":""}'::jsonb, true, 20),
  ('{"fr":"Stagiaire","en":"Intern"}'::jsonb, 'CNSS Kongo-Central II', '{"fr":"Stages en 2023 et 2025","en":"Internships in 2023 and 2025"}'::jsonb, '{"fr":"","en":""}'::jsonb, true, 30),
  ('{"fr":"Facilitateur","en":"Facilitator"}'::jsonb, 'CENI Boma', '{"fr":"Décembre 2023","en":"December 2023"}'::jsonb, '{"fr":"","en":""}'::jsonb, true, 40),
  ('{"fr":"Technicien informatique","en":"IT technician"}'::jsonb, 'Centre de vote', '{"fr":"Décembre 2023","en":"December 2023"}'::jsonb, '{"fr":"","en":""}'::jsonb, true, 50),
  ('{"fr":"Expérience professionnelle","en":"Work experience"}'::jsonb, 'DADA Dépôt', '{"fr":"Mars 2022 – décembre 2024","en":"March 2022 – December 2024"}'::jsonb, '{"fr":"","en":""}'::jsonb, true, 60)
) as v
where not exists (select 1 from public.experiences);

insert into public.educations (degree, institution, period, mention, published, sort_order)
select * from (values
  ('{"fr":"Licence en Sciences Informatiques, orientation Informatique de Gestion","en":"Bachelor''s degree (Licence) in Computer Science, Management Information Systems"}'::jsonb, 'Université de l''Alliance Chrétienne (UAC)', '2023–2025', '{"fr":"Distinction","en":"Distinction"}'::jsonb, true, 10),
  ('{"fr":"Graduat en Gestion Informatique","en":"Graduat (three-year degree) in IT Management"}'::jsonb, '', '2020–2023', '{"fr":"","en":""}'::jsonb, true, 20)
) as v
where not exists (select 1 from public.educations);

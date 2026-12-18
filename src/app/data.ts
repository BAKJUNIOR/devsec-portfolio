import type { IconName } from './shared/icons';

/*
 * ============================================================================
 *  TOUT LE CONTENU DU PORTFOLIO EST ICI.
 *  Modifiez ce fichier pour mettre à jour le site, sans toucher aux composants.
 *  Sources : CV personnel + CV Africa Talent Consulting (ATC).
 * ============================================================================
 */

// ---------------------------------------------------------------------------
// 1. Profil
// ---------------------------------------------------------------------------
export const profile = {
  firstName: 'Bassindou Junior',
  lastName: 'Bakayoko',
  shortName: 'Bakayoko Junior',
  initials: 'BJ',
  /**
   * PHOTO : déposez votre photo dans public/img/photo.jpg (format portrait 4:5, ex. 800 x 1000 px).
   * Tant que le fichier n'existe pas, les initiales s'affichent dans le cadre.
   */
  photo: 'img/photo.jpg',
  title: 'Développeur Full Stack Angular / Spring Boot',
  roles: [
    'Développeur Full Stack',
    'Développeur Angular',
    'Développeur Spring Boot',
    'Leader technique',
    'Consultant IT / AMOA',
    'Apprenti cybersécurité',
  ],
  intro:
    'Je conçois et développe des applications web métiers (banque, santé, SaaS) avec Angular et Spring Boot, ' +
    'en plaçant la sécurité au cœur du code. Je me forme aujourd’hui à la cybersécurité offensive et au forensic ' +
    'pour contribuer à la lutte contre la cybercriminalité.',
  cvUrl: 'cv/CV_Bakayoko_Bassindou_Junior.pdf',
  location: 'Bingerville, Côte d’Ivoire',
  phone: '+225 07 58 08 49 92',
  email: 'bakbassjunior@gmail.com',
  socials: [
    { icon: 'github', label: 'GitHub', url: 'https://github.com/BAKJUNIOR' },
    // Remplacez par l'URL exacte de votre profil LinkedIn.
    { icon: 'linkedin-in', label: 'LinkedIn', url: 'https://www.linkedin.com/search/results/all/?keywords=Bassindou%20Junior%20Bakayoko' },
    { icon: 'envelope', label: 'E-mail', url: 'mailto:bakbassjunior@gmail.com' },
  ] satisfies { icon: IconName; label: string; url: string }[],
};

/** Chiffres clés affichés dans l'en-tête. */
export const stats: { value: number; suffix: string; label: string }[] = [
  { value: 2, suffix: '+', label: 'ans d’expérience en entreprise' },
  { value: 7, suffix: '', label: 'projets livrés' },
  { value: 30, suffix: '+', label: 'technologies pratiquées' },
];

// ---------------------------------------------------------------------------
// 2. À propos : atouts (CV personnel, rubrique profil) et langues
// ---------------------------------------------------------------------------
export const strengths: string[] = [
  'Développement Full Stack avec des langages, frameworks et outils modernes',
  'Agile / Scrum : sprints, daily meetings, suivi Jira et Kanban',
  'Leadership technique : coordination d’équipe et livrables de qualité',
  'Collaboration avec des équipes pluridisciplinaires, bonne communication',
  'Adaptation rapide aux nouvelles technologies et résolution de problèmes',
  'Code maintenable et sécurisé',
  'Documentation technique claire et transfert de connaissances',
  'Polyvalence sur toutes les couches : frontend, backend, base de données, déploiement',
];

export const languages: { name: string; level: string }[] = [
  { name: 'Français', level: 'Langue maternelle' },
  { name: 'Anglais', level: 'Parlé et lu' },
  { name: 'Espagnol', level: 'Lu' },
];

// ---------------------------------------------------------------------------
// 3. Compétences techniques
//    level : 1 = Connaissance, 2 = Maîtrise, 3 = Expert (demi-points autorisés)
// ---------------------------------------------------------------------------
export interface Skill { name: string; level: number; }
export interface SkillGroup { title: string; icon: IconName; skills: Skill[]; }

export const skillGroups: SkillGroup[] = [
  {
    title: 'Langages',
    icon: 'code',
    skills: [
      { name: 'HTML / CSS', level: 3 },
      { name: 'Java', level: 2.5 },
      { name: 'TypeScript', level: 2 },
      { name: 'JavaScript', level: 2 },
      { name: 'Python', level: 1.5 },
      { name: 'Node.js', level: 1 },
      { name: 'Kotlin', level: 1 },
    ],
  },
  {
    title: 'Frameworks',
    icon: 'layers',
    skills: [
      { name: 'Spring Boot', level: 2.5 },
      { name: 'Angular', level: 2 },
      { name: 'Jakarta EE (Java EE)', level: 2 },
      { name: 'Django', level: 2 },
      { name: 'Bootstrap', level: 2 },
      { name: 'Tailwind CSS', level: 2 },
      { name: 'React', level: 1.5 },
      { name: 'Laravel', level: 1 },
    ],
  },
  {
    title: 'Bases de données',
    icon: 'database',
    skills: [
      { name: 'PostgreSQL', level: 2 },
      { name: 'MySQL', level: 2 },
      { name: 'MongoDB', level: 2 },
    ],
  },
  {
    title: 'Outils & DevOps',
    icon: 'terminal',
    skills: [
      { name: 'Git / GitHub / GitLab', level: 2.5 },
      { name: 'IntelliJ IDEA', level: 2.5 },
      { name: 'Postman', level: 2 },
      { name: 'Swagger', level: 2 },
      { name: 'Docker', level: 1.5 },
      { name: 'JUnit', level: 1.5 },
    ],
  },
  {
    title: 'Modélisation',
    icon: 'workflow',
    skills: [
      { name: 'UML / Merise', level: 2 },
      { name: 'Astah / PowerAMC', level: 2 },
      { name: 'PlantUML', level: 2 },
    ],
  },
  {
    title: 'Gestion de projet',
    icon: 'route',
    skills: [
      { name: 'Scrum / Agile', level: 2 },
      { name: 'Tableau Kanban', level: 2 },
      { name: 'Jira', level: 1 },
    ],
  },
];

/** Technologies et outils utilisés en projet, sans niveau (CV ATC + environnements des projets). */
export const otherTech: string[] = [
  'API REST', 'Microservices', 'JHipster', 'PrimeFaces', 'GlassFish', 'Maven', 'Cloudinary',
  'PgAdmin', 'PyCharm', 'JMerise', 'Microsoft Office',
];

/** Compétences fonctionnelles (CV ATC). */
export const functionalSkills: { label: string; value: string }[] = [
  { label: 'Secteurs', value: 'Groupes bancaires, Fintech' },
  { label: 'Banking System', value: 'Capital Banker' },
  { label: 'Interfaces bancaires', value: 'Mobile Banking, SMS Banking, Cash Management' },
  { label: 'Paiement mobile', value: 'Wave, Orange Money, MTN Mobile Money' },
  { label: 'Pilotage', value: 'Direction de projets Agile, méthodologie Scrum' },
];

// ---------------------------------------------------------------------------
// 4. Savoir-faire
// ---------------------------------------------------------------------------
export const knowHow: { icon: IconName; title: string; text: string; tags: string[] }[] = [
  {
    icon: 'layout-template',
    title: 'Frontend Angular',
    text: 'Back-offices et espaces clients modulaires : composants, services, routing, gestion des états (chargement, erreurs, notifications) et intégration d’APIs REST.',
    tags: ['Angular', 'TypeScript', 'RBAC'],
  },
  {
    icon: 'server',
    title: 'Backend & APIs',
    text: 'Conception et exposition d’APIs REST avec Spring Boot en architecture microservices, logique métier (virements, cycle de vie, notifications) et documentation des endpoints.',
    tags: ['Spring Boot', 'Microservices', 'JHipster'],
  },
  {
    icon: 'shield-check',
    title: 'Sécurisation applicative',
    text: 'Authentification et autorisation, rôles et permissions (RBAC) côté front et back, sécurisation des services et des paiements.',
    tags: ['Auth', 'RBAC', 'Paiement sécurisé'],
  },
  {
    icon: 'database',
    title: 'Données & modélisation',
    text: 'Analyse des besoins, modélisation UML / Merise, conception et déploiement de bases relationnelles PostgreSQL et MySQL.',
    tags: ['UML', 'Merise', 'PostgreSQL'],
  },
  {
    icon: 'landmark',
    title: 'Fonctionnel bancaire & AMOA',
    text: 'Plateformes digitales bancaires (Back Office, SMS Banking, Cash Management), recueil des exigences avec les métiers et rédaction des spécifications.',
    tags: ['Banque', 'Fintech', 'Spécifications'],
  },
  {
    icon: 'users',
    title: 'Lead technique & Agile',
    text: 'Coordination d’équipes, sprints Scrum, daily meetings, suivi Jira / Kanban, documentation et transfert de connaissances.',
    tags: ['Scrum', 'Jira', 'Kanban'],
  },
];

// ---------------------------------------------------------------------------
// 5. Parcours : expériences et formations
// ---------------------------------------------------------------------------
export interface TimelineItem { period: string; title: string; place: string; text?: string; }

export const experience: TimelineItem[] = [
  {
    period: '01/2026 – 05/2026',
    title: 'Consultant IT / Développeur Full Stack',
    place: 'Africa Talent Consulting',
    text: 'Plateforme digitale bancaire (Back Office, SMS Banking, Cash Management) pour BICICI et La Banque du Trésor (Trésor Public CI).',
  },
  {
    period: '02/2025 – 08/2025',
    title: 'Software Developer Full Stack / Leader technique',
    place: 'ATOS',
    text: 'Plateforme SaaS d’enquêtes et de collecte de données pour entreprises, avec génération de formulaires par IA.',
  },
  {
    period: '2024',
    title: 'Développeur Full Stack / Leader technique',
    place: 'Atos Digital Academy Côte d’Ivoire (ADACI)',
    text: 'Application de consultation médicale en ligne et API e-commerce (Lead Backend).',
  },
  {
    period: '02/2024 – 08/2024',
    title: 'Développeur Web',
    place: 'Centre National de Transfusion Sanguine (CNTS)',
    text: 'Application de gestion de parc automobile avec tableau de bord pour la Direction Générale.',
  },
  {
    period: '06/2021 – 11/2022',
    title: 'Développeur Web Backend (projet de soutenance)',
    place: 'ISMI, Institut de Sécurité Maritime Interrégional',
    text: 'Application de gestion de patrimoine en Jakarta EE, déployée sur GlassFish.',
  },
];

export const education: TimelineItem[] = [
  { period: '2025', title: 'Master Ingénierie de Projet Informatique et Nouvelles Technologies (IPI-NT)', place: 'Université Polytechnique de Bingerville' },
  { period: '2024', title: 'Formation intensive Développeur Full Stack Java / Angular', place: 'Atos Digital Academy Côte d’Ivoire (ADACI), ATOS' },
  { period: '2024', title: 'Certification : API REST avec Spring Boot et interfaces web avec Angular', place: 'Udemy' },
  { period: '2022', title: 'Licence MIAGE (Méthodes Informatiques Appliquées à la Gestion des Entreprises)', place: 'Université Polytechnique de Bingerville' },
  { period: '2019', title: 'Baccalauréat scientifique, série D', place: 'Collège Koné Idrissa' },
];

// ---------------------------------------------------------------------------
// 6. Projets
// ---------------------------------------------------------------------------
export type ProjectCategory = 'banque' | 'saas' | 'sante' | 'gestion';
export const projectCategories: { value: ProjectCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'Tous' },
  { value: 'banque', label: 'Banque & Fintech' },
  { value: 'saas', label: 'SaaS & e-commerce' },
  { value: 'sante', label: 'Santé' },
  { value: 'gestion', label: 'Gestion & RH' },
];

export interface Project {
  title: string;
  client: string;
  period: string;
  role: string;
  category: ProjectCategory;
  icon: IconName;
  tasks: string[];
  /** Points liés à la sécurité : affichés avec un badge bouclier. */
  security?: string[];
  stack: string[];
  link?: string;
}

export const projects: Project[] = [
  {
    title: 'Plateforme digitale bancaire',
    client: 'BICICI · La Banque du Trésor (Trésor Public CI)',
    period: '01/2026 – 05/2026',
    role: 'Développeur Full Stack (dominante frontend)',
    category: 'banque',
    icon: 'landmark',
    tasks: [
      'Back Office Angular pour la gestion des opérations bancaires',
      'Interfaces dynamiques et modulaires (composants, services, routing)',
      'Intégration des APIs REST, gestion des états (loading, erreurs, notifications)',
      'APIs REST Spring Boot en microservices pour SMS Banking et Cash Management',
      'Logique métier : virements, notifications, gestion des services',
    ],
    security: ['Rôles et permissions (RBAC) côté interface', 'Sécurisation des services : authentification, autorisation'],
    stack: ['Angular', 'Spring Boot', 'Microservices', 'JHipster', 'PostgreSQL', 'Docker', 'Scrum'],
  },
  {
    title: 'Plateforme SaaS d’enquêtes',
    client: 'ATOS',
    period: '02/2025 – 08/2025',
    role: 'Software Developer Full Stack / Leader technique',
    category: 'saas',
    icon: 'chart-no-axes-combined',
    tasks: [
      'Front Angular pour les espaces Back-Office et Client',
      'Création de formulaires : templates prédéfinis et formulaires personnalisés',
      'Génération automatique de formulaires par IA à partir d’un prompt',
      'Endpoints : formulaires, questions, réponses, utilisateurs, rapports',
      'Cycle de vie des enquêtes et traitement des réponses',
    ],
    security: ['Rôles et permissions (Super Admin, Admin, Répondant)'],
    stack: ['Angular', 'Spring Boot', 'Microservices', 'JHipster', 'PostgreSQL', 'Docker'],
  },
  {
    title: 'Consultation médicale en ligne',
    client: 'Atos Digital Academy',
    period: '2024',
    role: 'Développeur Full Stack, leader technique',
    category: 'sante',
    icon: 'heart',
    tasks: [
      'Profils patients (historique médical) et médecins (qualifications, disponibilités)',
      'Prise de rendez-vous en temps réel et réservation de créneaux',
      'Paiement via Wave, Orange Money et MTN Mobile Money',
      'Suivi des transactions avec notifications en temps réel',
    ],
    security: ['Authentification sécurisée patients et médecins', 'Validation sécurisée des paiements'],
    stack: ['Spring Boot', 'Angular', 'PostgreSQL', 'Docker', 'Astah', 'Agile'],
  },
  {
    title: 'API e-commerce',
    client: 'Atos Digital Academy',
    period: '2023 – 2024',
    role: 'Lead Backend',
    category: 'saas',
    icon: 'server',
    tasks: [
      'API utilisateurs, produits, paiements, commandes et articles de commande',
      'Endpoints RESTful CRUD et gestion des paniers',
      'Gestion des images produits avec Cloudinary',
      'Base PostgreSQL et documentation des endpoints',
    ],
    security: ['Module de paiement sécurisé'],
    stack: ['Java 17', 'Spring Boot', 'PostgreSQL', 'Cloudinary', 'Maven'],
  },
  {
    title: 'Gestion de parc automobile',
    client: 'CNTS, Centre National de Transfusion Sanguine',
    period: '02/2024 – 08/2024',
    role: 'Développeur Web',
    category: 'gestion',
    icon: 'route',
    tasks: [
      'Module véhicules : ajout, modification et suivi de l’état',
      'Module incidents : pannes, réparations et maintenances',
      'Intégration complète du frontend',
      'Tableau de bord des indicateurs clés pour la Direction Générale',
    ],
    stack: ['Django', 'PostgreSQL', 'UML', 'JMerise', 'PyCharm', 'PgAdmin'],
  },
  {
    title: 'Gestion de patrimoine',
    client: 'ISMI, Institut de Sécurité Maritime Interrégional',
    period: '06/2021 – 11/2022',
    role: 'Développeur Web Backend',
    category: 'gestion',
    icon: 'briefcase',
    tasks: [
      'Recueil des exigences avec les métiers et spécifications techniques',
      'Backend de gestion des biens immobiliers, matériels et actifs financiers',
      'Tableau de bord avec rapports financiers exportables',
      'Interfaces PrimeFaces et déploiement optimisé sur GlassFish',
    ],
    security: ['Authentification et autorisation basées sur les rôles'],
    stack: ['Jakarta EE', 'PrimeFaces', 'MySQL', 'GlassFish', 'UML'],
  },
  {
    title: 'Application RH : gestion des congés',
    client: 'Projet de soutenance',
    period: '06/2023 – 10/2024',
    role: 'Développeur Full Stack',
    category: 'gestion',
    icon: 'users',
    tasks: [
      'Gestion des employés, des responsables et de la hiérarchie',
      'Workflow d’approbation, de refus ou de modification des congés',
      'Notifications par e-mail des décisions',
      'Tableau de bord des demandes en attente',
    ],
    security: ['Accès par rôle (employé / responsable)'],
    stack: ['Jakarta EE', 'PrimeFaces', 'MySQL', 'GlassFish', 'UML'],
  },
];

// ---------------------------------------------------------------------------
// 7. VOLET SÉCURITÉ
//    Pour suivre votre progression, modifiez seulement :
//      - `status`   : 'done' (terminé) | 'progress' (en cours) | 'todo' (à venir)
//      - `progress` : pourcentage de 0 à 100
//      - `value` des plateformes CTF
//      - le journal `securityLog` (ajoutez une ligne EN HAUT à chaque étape)
// ---------------------------------------------------------------------------
export type Status = 'done' | 'progress' | 'todo';

/** Acquis sécurité issus des projets réels. */
export const securitySkills: { icon: IconName; title: string; text: string }[] = [
  { icon: 'key-round', title: 'Authentification & autorisation', text: 'Authentification des patients, médecins et employés ; sécurisation des services en microservices.' },
  { icon: 'lock', title: 'Contrôle d’accès (RBAC)', text: 'Rôles et permissions côté interface Angular et côté API (Super Admin, Admin, Répondant, responsable).' },
  { icon: 'shield-check', title: 'Paiements sécurisés', text: 'Intégration de Wave, Orange Money et MTN MoMo, validation des transactions.' },
  { icon: 'landmark', title: 'Contexte bancaire', text: 'Plateformes bancaires soumises à de fortes exigences de confidentialité et de traçabilité.' },
  { icon: 'code', title: 'Code sûr & maintenable', text: 'Gestion des erreurs, validation des entrées, revues de code et documentation.' },
  { icon: 'terminal', title: 'Socle technique', text: 'Linux, Docker, Git, APIs REST et bases de données : un socle utile pour l’audit et l’analyse.' },
];

export interface RoadmapStep {
  months: string;
  title: string;
  icon: IconName;
  status: Status;
  progress: number;
  goals: string[];
  tools: string[];
}

/** Plan de formation cybersécurité sur 6 à 12 mois. */
export const roadmap: RoadmapStep[] = [
  {
    months: 'Mois 1 – 2',
    title: 'Fondamentaux : réseaux, Linux, scripting',
    icon: 'network',
    status: 'progress',
    progress: 20,
    goals: ['Modèle TCP/IP, DNS, HTTP/HTTPS', 'Administration Linux et ligne de commande', 'Scripts Bash et Python pour l’automatisation'],
    tools: ['Linux', 'Wireshark', 'Bash', 'Python'],
  },
  {
    months: 'Mois 2 – 4',
    title: 'Sécurité web : OWASP Top 10',
    icon: 'bug',
    status: 'todo',
    progress: 0,
    goals: ['Injections, XSS, contrôle d’accès défaillant, SSRF', 'Auditer mes propres applications Angular / Spring Boot', 'Labs PortSwigger Web Security Academy'],
    tools: ['Burp Suite', 'OWASP ZAP', 'Juice Shop'],
  },
  {
    months: 'Mois 4 – 7',
    title: 'Tests d’intrusion (pentest)',
    icon: 'target',
    status: 'todo',
    progress: 0,
    goals: ['Méthodologie : reconnaissance, énumération, exploitation, rapport', 'Machines TryHackMe et Hack The Box', 'Préparation de l’eJPT'],
    tools: ['Nmap', 'Metasploit', 'Gobuster', 'Hydra'],
  },
  {
    months: 'Mois 6 – 9',
    title: 'Forensic & réponse à incident',
    icon: 'file-search',
    status: 'todo',
    progress: 0,
    goals: ['Acquisition et analyse de preuves numériques', 'Analyse mémoire, disque et trafic réseau', 'Chaîne de traçabilité de la preuve et rapports d’enquête'],
    tools: ['Autopsy', 'Volatility', 'FTK Imager', 'Wireshark'],
  },
  {
    months: 'Mois 8 – 12',
    title: 'Certifications & CTF',
    icon: 'award',
    status: 'todo',
    progress: 0,
    goals: ['CompTIA Security+', 'eJPT (Junior Penetration Tester)', 'Participation régulière à des CTF'],
    tools: ['Security+', 'eJPT', 'Root-Me', 'CTFtime'],
  },
];

export const certifications: { name: string; org: string; status: Status; date: string }[] = [
  { name: 'API REST Spring Boot & interfaces Angular', org: 'Udemy', status: 'done', date: '2024' },
  { name: 'eJPT, Junior Penetration Tester', org: 'INE Security', status: 'todo', date: 'Objectif 2027' },
  { name: 'CompTIA Security+', org: 'CompTIA', status: 'todo', date: 'Objectif 2027' },
];

/** Plateformes d'entraînement : mettez à jour le compteur au fil de l'eau. */
export const ctfPlatforms: { name: string; metric: string; value: number; url: string }[] = [
  { name: 'TryHackMe', metric: 'salles terminées', value: 0, url: 'https://tryhackme.com' },
  { name: 'PortSwigger', metric: 'labs résolus', value: 0, url: 'https://portswigger.net/web-security' },
  { name: 'Root-Me', metric: 'challenges', value: 0, url: 'https://www.root-me.org' },
  { name: 'Hack The Box', metric: 'machines', value: 0, url: 'https://www.hackthebox.com' },
];

/** Journal de bord : ajoutez une ligne en haut à chaque étape franchie. */
export const securityLog: { date: string; text: string }[] = [
  { date: '12/2026', text: 'Révision des bases réseau (TCP/IP, DNS, HTTP) et de Linux.' },
  { date: '12/2026', text: 'Lancement du plan de formation cybersécurité sur 6 à 12 mois.' },
];

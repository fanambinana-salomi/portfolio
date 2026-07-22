export const profile = {
  name: "Fidinirina Salomi",
  title: "Développeur Full Stack",
  email: "salomi.fidinirina21@gmail.com",
  phone: "+261 32 63 636 03",
  location: "Andohatapenaka, Antananarivo",
  github: "https://github.com/salomi-fidinirina21",
  portfolio: "https://salomi-fidinirina21.github.io/Portfolio/",
  heroIntro:
    "Développeur full stack en Master I Informatique Appliquée et Gestion d'Entreprise à ESMIA Innovation. Je conçois des applications web modernes, des API REST et des interfaces React soignées.",
  about: [
    "Développeur Full Stack actuellement en Master I en Informatique Appliquée et Gestion d'Entreprise, avec une expérience professionnelle en développement d'applications web modernes. J'interviens sur la conception d'API REST, le développement backend avec NestJS, Symfony et Java, ainsi que sur le développement frontend avec React et TypeScript.",
    "J'ai également réalisé des applications complètes en Python et Odoo, en assurant la conception des bases de données PostgreSQL et MySQL. Curieux, rigoureux et passionné par les nouvelles technologies, je recherche constamment des solutions performantes et évolutives.",
  ],
};

export const education = [
  {
    degree: "Master I Informatique Appliquée et Gestion d'Entreprise",
    school: "ESMIA Innovation",
    period: "Depuis janvier 2026",
    status: "En cours",
  },
  {
    degree:
      "Licence Informatique, Multimédia, TIC et Intelligence Artificielle",
    school: "ISPM Antsobolo Ambato",
    period: "2022 – 2025",
  },
  {
    degree: "Baccalauréat série C",
    school: "CPE Andreafanambohijanahary",
    period: "2021",
  },
];

export const experience = [
  {
    role: "Stagiaire Développeur Backend (télétravail)",
    company: "Équipe RCAM — Projet Intranet BMOI Bank",
    period: "Depuis le 08 juin 2026",
    highlights: [
      "Maintenance corrective et évolutive d'une application Intranet bancaire",
      "Développement NestJS / TypeScript et composants React",
      "Manipulation des données PostgreSQL et collaboration Git",
    ],
  },
  {
    role: "Stagiaire Développeur Full Stack",
    company: "ORTM Anosy — Application web de facturation",
    period: "Février 2025 – Juillet 2025",
    highlights: [
      "Conception et développement de SmartBill",
      "Backend Symfony, interfaces Twig / JavaScript / Tailwind CSS",
      "Base MySQL, authentification et gestion des factures",
    ],
  },
];

export const skillCategories = [
  {
    title: "Langages",
    items: ["PHP", "TypeScript", "JavaScript", "Java", "Python", "SQL"],
  },
  {
    title: "Frameworks & bibliothèques",
    items: [
      "Symfony",
      "NestJS",
      "React",
      "Odoo",
      "Java EE",
      "Streamlit",
      "Spring Boot",
    ],
  },
  {
    title: "Frontend",
    items: ["HTML5", "CSS3", "Tailwind CSS", "Twig"],
  },
  {
    title: "Bases de données",
    items: ["PostgreSQL", "MySQL"],
  },
  {
    title: "Intelligence artificielle",
    items: ["LangChain", "ChromaDB", "Sentence Transformers", "RAG"],
  },
  {
    title: "Outils",
    items: ["Git", "GitHub", "Docker", "Podman", "Postman", "VS Code"],
  },
  {
    title: "Méthodes",
    items: ["Agile Scrum", "API REST", "UML", "MVC"],
  },
];

export const softSkills = [
  "Rigueur",
  "Curiosité",
  "Travail en équipe",
  "Veille technologique",
  "Communication",
];

export const languages = [
  { name: "Malagasy", level: "Langue maternelle" },
  { name: "Français", level: "Courant" },
  { name: "Allemand", level: "Niveau A1" },
  { name: "Anglais", level: "Niveau débutant" },
];

export const projects = [
  {
    id: "smartbill",
    title: "SmartBill",
    subtitle: "Application web de facturation — ORTM Anosy",
    status: null,
    description:
      "Application web de facturation réalisée lors de mon stage à l'ORTM Anosy. SmartBill permet de gérer les clients, générer des factures, suivre les paiements et consulter l'historique avec une interface claire et des documents prêts à imprimer.",
    tags: ["Symfony", "MySQL", "Tailwind CSS", "Stage"],
    image: null,
    fallback: "SB",
  },
  {
    id: "myuniversity",
    title: "ERP MyUniversity",
    subtitle: "Gestion des activités universitaires",
    status: null,
    description:
      "ERP destiné à la gestion des activités universitaires : conception de l'architecture, implémentation des fonctionnalités métier, gestion des utilisateurs et des données académiques.",
    tags: ["Java EE", "JSP", "Servlets", "MySQL"],
    image: null,
    fallback: "MU",
  },
];

export const newProjects = [
  {
    id: "intranet-bmoi",
    title: "Intranet BMOI Bank",
    subtitle: "Équipe RCAM — Stage backend",
    status: "En cours",
    description:
      "Participation à la maintenance corrective et évolutive d'une application Intranet bancaire. Réalisation des demandes Fix et Feat, développement NestJS / TypeScript, intervention sur des composants React et mise à jour des données PostgreSQL.",
    tags: ["NestJS", "TypeScript", "React", "PostgreSQL", "Git"],
    image: null,
    fallback: "BM",
  },
  {
    id: "rag-local",
    title: "Système RAG local",
    subtitle: "Clone de NotebookLM",
    status: null,
    description:
      "Conception d'une application RAG (Retrieval-Augmented Generation) fonctionnant localement. Intégration d'un moteur de recherche sémantique, interface Streamlit, gestion de documents PDF et génération de réponses contextualisées.",
    tags: ["Python", "Streamlit", "LangChain", "ChromaDB", "Sentence Transformers"],
    image: null,
    fallback: "RAG",
  },
];

export const skillIcons = [
  // Devicon fournit des SVG homogènes et évite les liens Wikimedia susceptibles de changer.
  { name: "HTML5", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
  { name: "CSS3", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
  { name: "JavaScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
  { name: "TypeScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
  { name: "PHP", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg" },
  { name: "Java", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
  { name: "Python", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
  { name: "SQL", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg" },
  { name: "Symfony", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/symfony/symfony-original.svg" },
  { name: "NestJS", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg" },
  { name: "React", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
  { name: "Odoo", src: "https://cdn.simpleicons.org/odoo/714B67" },
  { name: "Java EE", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
  { name: "Streamlit", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/streamlit/streamlit-original.svg" },
  { name: "Spring Boot", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg" },
  { name: "Tailwind CSS", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Twig", src: "https://twig.symfony.com/images/logo.png" },
  { name: "PostgreSQL", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
  { name: "MySQL", src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
];

export const navLinks = [
  { href: "#accueil", label: "Accueil" },
  { href: "#a-propos", label: "À propos" },
  { href: "#competences", label: "Compétences" },
  { href: "#projets", label: "Projets" },
  { href: "#nouveaux-projets", label: "Nouveaux projets" },
  { href: "#contact", label: "Contact" },
];

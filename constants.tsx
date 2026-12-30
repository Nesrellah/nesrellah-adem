import React from 'react';
import {
  Terminal,
  Layout,
  Server,
  Database,
  Smartphone,
  Shield,
  Lightbulb,
  Users,
  Clock,
} from 'lucide-react';
import {
  Project,
  Experience,
  SkillCategory,
  Certification,
  Education,
} from './types';

export const PERSONAL_INFO = {
  name: "Nesrellah Adem",
  title: "Software Engineer",
  specialization: "Full-Stack Development & Cybersecurity",
  email: "neseadem211@gmail.com",
  phone: "+251902468704",
  location: "6 Kilo, Addis Ababa, Ethiopia",
  github: "https://github.com/Nesrellah",
  linkedin: "https://www.linkedin.com/in/nesrellah-adem-8b047233a/",
  tryhackme: "https://tryhackme.com/p/thenasrijr",
  telegram: "thenasrijr",
  telegramLink: "https://t.me/thenasrijr",
  cvLink: "/cv/Nesrellah_Adem_Software_Engineer_CV.pdf",
  cvFileName: "Nesrellah_Adem_Software_Engineer_CV.pdf",
  availability: "Final Year SE Student · Available for Roles",
  summary:
    "Final year Software Engineering student at Addis Ababa University with practical experience in full-stack development and building database-driven applications. Combines software development knowledge with a cybersecurity background to build secure, reliable, and maintainable solutions.",
};

export const EDUCATION: Education = {
  degree: "Bachelor of Software Engineering",
  stream: "Cybersecurity Stream",
  institution: "Addis Ababa University",
  location: "6 Kilo, Addis Ababa",
  period: "2023 – 2027",
  status: "Final Year Student",
};

export const QUICK_HIGHLIGHTS = [
  { value: "2023–2027", label: "BSc. Software Engineering, AAU" },
  { value: "2", label: "Industry & Security Experiences" },
  { value: "8", label: "Certificates & CTF Awards" },
  { value: "8", label: "Software & Security Projects" },
];

export const FULL_CV_TEXT = `
NESRELLAH ADEM - SOFTWARE ENGINEER
Phone: ${PERSONAL_INFO.phone} | Email: ${PERSONAL_INFO.email}
GitHub: ${PERSONAL_INFO.github}
LinkedIn: ${PERSONAL_INFO.linkedin}
TryHackMe: ${PERSONAL_INFO.tryhackme}

PROFILE SUMMARY
${PERSONAL_INFO.summary}

EDUCATION
${EDUCATION.degree} (${EDUCATION.stream})
${EDUCATION.institution} — ${EDUCATION.period}

TECHNICAL SKILLS
- Programming Languages: JavaScript, TypeScript, Python, Java
- Frontend & UI/UX: React, Next.js, Tailwind CSS, HTML, CSS, Figma, UI/UX Design
- Backend: Express.js, Node.js, Flask, PHP, REST APIs
- Databases & Tools: PostgreSQL, MySQL, MongoDB, Prisma ORM, Supabase, Firebase, Git, GitHub, Docker
- Mobile App: Flutter, Kotlin

SOFT SKILLS
- Problem Solving, Team Work, Time Management

EXPERIENCE
1. FETAN – DOOH Advertising Management ERP (Fetan Advertisement)
Contributed to the development of a web-based ERP-style platform for managing digital out-of-home advertising operations, centralizing client, contract, campaign, digital screen, and payment management. Designed the UI/UX in Figma and worked on full-stack development, REST API integration, database design, JWT authentication, and role-based access control.
Tech: Figma, UI/UX Design, Next.js, TypeScript, Tailwind CSS, Node.js, Express.js, PostgreSQL, Prisma ORM, Supabase, JWT, RBAC

2. INSA – PKI Department | Cybersecurity Experience
Gained practical experience with PKI operations, digital certificates, and cryptographic security.

PROJECTS
1. ARGUS – Endpoint Security System (Senior Capstone · 2026–2027)
Final-year Software Engineering capstone focused on endpoint security and preventing unauthorized data transfers, exploring endpoint monitoring, USB device control, security policy enforcement, and identifying endpoint-related security risks.
Focus: Endpoint Security, Device Monitoring, Data Protection, Security Policy Enforcement

2. Cadence – Weekly Habit & Task Tracker (Personal Project)
Track habits by frequency, not streaks. Built around "N times per week" goals with Done/Not Today actions, automatic weekly scoring, versioned target history, and Supabase Row Level Security.
Tech: Next.js, React, Tailwind CSS, Supabase, PostgreSQL, Auth, RLS, Vercel

3. Task Management System
Full-stack task management web application with role-based task assignment.
Tech: HTML, CSS, JavaScript, Next.js, MySQL, REST APIs

4. Mini Shop Website
Full-stack mini e-commerce website built using Python Flask.
Tech: Python, Flask, HTML, CSS, JavaScript, MySQL, REST APIs

5. Gym Management Application
Mobile and web-based system for managing trainer-assigned workouts.
Tech: Kotlin, Flutter, Next.js, MySQL

6. Hotel Booking Website (Frontend Practice)
Modern hotel booking and room showcase UI with categories, pricing, ratings, amenities, guest reviews, and date selection.
Tech: Next.js, React, Tailwind CSS
GitHub: https://github.com/Nesrellah/hotel-booking

7. Shop List Organizer (Java CLI / DSA)
Console-based Java application for managing shopping lists and item categories using core Data Structures & Algorithms concepts.
Tech: Java, DSA, CLI
GitHub: https://github.com/Nesrellah/shop-list-organizer

8. XXO Game (Java Console Game)
No-GUI two-player X/O game in Java using numbered coordinates with automatic turn switching and winner detection.
Tech: Java, CLI, Turn-Based Logic, Win Detection
GitHub: https://github.com/Nesrellah/xo-game-java

CERTIFICATIONS & CTF ACHIEVEMENTS
- Geez Tech Web Security Specialist (GTWSS) — GeezSecurity (Jan 2026)
- Geez Tech Security Tester v2 (GTSTv2) — GeezSecurity (Jul 2025)
- Programming Fundamentals — Udacity · Ethiopian 5 Million Coders (Sep 2024)
- Advent of Cyber 2025 — TryHackMe (Dec 2025)
- ICCA CTF Competition 2026 — Ethiopian Cyber Security Association & ECA (Jun 2026)
- Ethiopian CyberShield 2026 — ALX Ethiopia, SecureLabs, Yekolo Temari & Gundan Technology (Sep 2026)
- Ethiopia CyberShield Showdown CTF 2025 — ALX Ethiopia & Yekolo Temari (Sep 2025)
- North Pole CTF — HackFury & Cyber Dune (Dec 2026)
`;

export const SKILL_CATEGORIES: (SkillCategory & { icon: React.ReactNode })[] = [
  {
    category: "Programming Languages",
    skills: ["JavaScript", "TypeScript", "Python", "Java"],
    icon: <Terminal className="w-5 h-5" />,
  },
  {
    category: "Frontend & UI/UX",
    skills: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS", "Figma", "UI/UX Design"],
    icon: <Layout className="w-5 h-5" />,
  },
  {
    category: "Backend & APIs",
    skills: ["Node.js", "Express.js", "Flask", "PHP", "REST APIs"],
    icon: <Server className="w-5 h-5" />,
  },
  {
    category: "Databases & ORMs",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Prisma ORM", "Supabase", "Firebase"],
    icon: <Database className="w-5 h-5" />,
  },
  {
    category: "Mobile & DevOps Tools",
    skills: ["Flutter", "Kotlin", "Git", "GitHub", "Docker"],
    icon: <Smartphone className="w-5 h-5" />,
  },
  {
    category: "Security & Authentication",
    skills: [
      "PKI Operations",
      "Digital Certificates",
      "Cryptographic Security",
      "Endpoint Security",
      "JWT",
      "RBAC",
    ],
    icon: <Shield className="w-5 h-5" />,
  },
];

export const SOFT_SKILLS = [
  {
    name: "Problem Solving",
    icon: <Lightbulb className="w-4 h-4" />,
  },
  {
    name: "Team Work",
    icon: <Users className="w-4 h-4" />,
  },
  {
    name: "Time Management",
    icon: <Clock className="w-4 h-4" />,
  },
];

export const EXPERIENCES: Experience[] = [
  {
    title: "DOOH Advertising Management ERP",
    company: "FETAN (Fetan Advertisement)",
    role: "UI/UX Designer & Full-Stack Developer",
    period: "UI/UX & Full-Stack",
    summary:
      "Contributed to a web-based ERP-style platform for managing digital out-of-home advertising operations, centralizing client, contract, campaign, digital screen, and payment management.",
    description: [
      "Designed the user interface and user experience (UI/UX) in Figma, turning multi-module ERP workflows into clean, intuitive layouts.",
      "Worked across full-stack development including frontend implementation, REST API integration, and relational database design.",
      "Implemented JWT authentication and role-based access control (RBAC) to secure client, contract, campaign, screen, and payment operations.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "Supabase",
      "JWT",
      "RBAC",
      "Figma",
      "UI/UX Design",
    ],
    type: "work",
  },
  {
    title: "PKI Department",
    company: "INSA",
    role: "Cybersecurity Experience",
    period: "Cybersecurity",
    description: [
      "Gained practical experience with Public Key Infrastructure (PKI) operations and lifecycle workflows.",
      "Worked hands-on with digital certificates and core cryptographic security concepts.",
    ],
    technologies: [
      "PKI Operations",
      "Digital Certificates",
      "Cryptographic Security",
    ],
    type: "security",
  },
];

export const PROJECTS: Project[] = [
  {
    title: "ARGUS",
    subtitle: "Endpoint Security System",
    description:
      "Final-year Software Engineering capstone focused on endpoint security and preventing unauthorized data transfers. The project explores endpoint monitoring, USB device control, security policy enforcement, and identifying potential endpoint-related security risks.",
    technologies: [
      "Endpoint Security",
      "Device Monitoring",
      "USB Device Control",
      "Data Protection",
      "Security Policy Enforcement",
    ],
    role: "Endpoint Security & DLP",
    category: "security",
    status: "Senior Capstone · 2026–2027",
    featured: true,
    highlights: [
      "USB Device Control",
      "Endpoint Monitoring",
      "Policy Enforcement",
      "Risk Detection",
    ],
  },
  {
    title: "Cadence",
    subtitle: "Track habits by frequency, not streaks.",
    description:
      "A weekly habit and task tracker built around \"N times per week\" goals instead of rigid daily streaks. Check tasks off each day, skip a day without penalty, and get an automatic weekly evaluation showing completed vs. missed sessions, per task and overall.",
    longDescription: [
      "Most habit trackers punish you for missing a single day. Cadence is built around how people actually plan: \"study 3 times a week,\" \"gym twice a week.\" Each day shows only the tasks still relevant, grouped by category. Mark a task done, or hit \"Not today\" to skip it without hurting your score. Once a task reaches its weekly target, it drops off the remaining days.",
      "At the end of each week, Cadence evaluates every task: completed vs. target, percentage, and sessions missed. A dashboard shows daily progress, weekly trends, and a four-week overview. Changing a task's target mid-week recalculates the current week immediately without rewriting past weeks.",
    ],
    technologies: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "RLS",
      "Vercel",
    ],
    role: "Personal Full-Stack Project",
    category: "habit",
    status: "Deployed",
    githubUrl: "https://github.com/Nesrellah/cadence",
    highlights: ["Weekly frequency goals", "Supabase RLS", "Spec-driven"],
    keyFeatures: [
      "Weekly frequency targets (1–7 times per week) instead of daily streaks",
      "Daily view grouped by category, with Done and Not Today actions",
      "Per-task and overall weekly scoring with a missed-sessions breakdown",
      "Daily and weekly progress charts plus a four-week overview grid",
      "Editable and deletable categories",
      "Light and dark mode, with a black-and-white design and a single blue accent",
    ],
    engineeringHighlights: [
      "Weekly percentages are computed at read time from daily logs rather than stored, preventing data drift.",
      "Mid-week target changes are versioned in a history table so past weeks preserve their original numbers.",
      "Postgres Row Level Security (RLS) isolates each user's data directly at the database level.",
      "Spec-driven build: PRD, architecture, and design system were written first and implemented phase by phase.",
    ],
  },
  {
    title: "Task Management System",
    description:
      "Full-stack task management web application featuring role-based task assignment, allowing managers to assign and track tasks while team members manage their assigned work.",
    technologies: ["HTML", "CSS", "JavaScript", "Next.js", "MySQL", "REST APIs"],
    role: "Full-Stack Developer",
    category: "fullstack",
    githubUrl: "https://github.com/melllow2/Task_management_system_2024_25",
    highlights: ["Role-based assignment", "RESTful backend"],
  },
  {
    title: "Mini Shop Website",
    description:
      "Full-stack mini e-commerce website built using Python Flask with product listing, database integration, and responsive user interaction features.",
    technologies: ["Python", "Flask", "HTML", "CSS", "JavaScript", "MySQL", "REST APIs"],
    role: "Full-Stack Developer",
    category: "web",
    githubUrl: "https://github.com/Nesrellah/mini-shop-app",
    highlights: ["Product catalog", "E-commerce flow"],
  },
  {
    title: "Gym Management Application",
    description:
      "Cross-platform mobile and web-based system for managing trainer-assigned workouts and tracking member progress seamlessly across devices.",
    technologies: ["Kotlin", "Flutter", "Next.js", "MySQL"],
    role: "Mobile & Web Developer",
    category: "mobile",
    tier: "core",
    githubUrl: "https://github.com/Habtewold-D/Gym_management_system_flutter_2024_25",
    highlights: ["Trainer-assigned workouts", "Mobile & web"],
  },
  {
    title: "Hotel Booking Website",
    subtitle: "Room discovery & reservation UI",
    description:
      "Frontend practice project featuring luxury room listings, pricing, ratings, amenities, guest reviews, and interactive check-in/check-out date picking powered by structured mock data.",
    technologies: ["Next.js", "React", "Tailwind CSS"],
    role: "Frontend Practice",
    category: "hotel",
    tier: "practice",
    githubUrl: "https://github.com/Nesrellah/hotel-booking",
  },
  {
    title: "Shop List Organizer",
    subtitle: "Java console application",
    description:
      "Lightweight Java CLI application for managing shopping lists and item categories. Built using core Data Structures and Algorithms concepts to handle organizing and processing items cleanly without a GUI.",
    technologies: ["Java", "DSA", "CLI"],
    role: "Console & DSA Project",
    category: "cli",
    tier: "practice",
    githubUrl: "https://github.com/Nesrellah/shop-list-organizer",
  },
  {
    title: "XXO Game",
    subtitle: "Java coordinate-based console game",
    description:
      "Simple no-GUI two-player X/O game written in Java and played with numbered grid coordinates. Automatically alternates turns between X and O, keeps the game easy to play, and determines the winner.",
    technologies: ["Java", "CLI", "Turn-Based Logic", "Win Detection"],
    role: "Console Game",
    category: "game",
    tier: "practice",
    githubUrl: "https://github.com/Nesrellah/xo-game-java",
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    name: "Geez Tech Web Security Specialist",
    issuer: "GeezSecurity",
    date: "Jan 2026",
    status: "Certified",
    category: "certification",
    image: "/images/gtwss.png",
    credentialId: "GTWSSV1R1AA00176",
    note: "Intermediate web security training & 24-hour practical exam",
  },
  {
    name: "Geez Tech Security Tester v2",
    issuer: "GeezSecurity",
    date: "Jul 2025",
    status: "Certified",
    category: "certification",
    image: "/images/gtst-v2.png",
    note: "Cyber security training passed with distinction",
  },
  {
    name: "Programming Fundamentals",
    issuer: "Udacity · 5 Million Ethiopian Coders",
    date: "Sep 2024",
    status: "Certified",
    category: "certification",
    image: "/images/programming-fundamentals.png",
    verifyUrl: "https://www.udacity.com/certificate/e/f43c4288-4c30-11ef-b585-db6b4cc2512c",
    note: "Verified Nanodegree program completion certificate",
  },
  {
    name: "North Pole CTF",
    issuer: "HackFury · Cyber Dune",
    date: "Dec 2026",
    status: "Participant",
    category: "ctf",
    image: "/images/north-pole-ctf-2026.png",
    credentialId: "e42e27fe0c861fe9e973b75c35789dc1",
    verifyUrl: "https://www.hackfury.com/verify/e42e27fe0c861fe9e973b75c35789dc1",
    note: "Capture The Flag competition certificate",
  },
  {
    name: "Ethiopian CyberShield 2026",
    issuer: "ALX Ethiopia · SecureLabs · Yekolo Temari · Gundan",
    date: "Sep 2026",
    status: "Participant",
    category: "ctf",
    image: "/images/cybershield-2026.png",
    note: "4-day event: system hardening, Red Team attacks & incident response",
  },
  {
    name: "ICCA CTF Competition 2026",
    issuer: "Ethiopian Cyber Security Association · ECA · Yekolo Temari",
    date: "Jun 2026",
    status: "Completed",
    category: "ctf",
    image: "/images/icca-2026.png",
    note: "International Conference on Cybersecurity and AI (ICCA 2026)",
  },
  {
    name: "Advent of Cyber 2025",
    issuer: "TryHackMe",
    date: "Dec 2025",
    status: "Completed",
    category: "ctf",
    image: "/images/advent-of-cyber-2025.png",
    credentialId: "THM-OWFRQRQA9E",
    note: "Completed 24 cybersecurity challenges",
  },
  {
    name: "CyberShield Showdown CTF 2025",
    issuer: "ALX Ethiopia · Yekolo Temari",
    date: "Sep 2025",
    status: "Participant",
    category: "ctf",
    image: "/images/cybershield-2025.png",
    note: "Ethiopia CyberShield Showdown CTF held in Addis Ababa",
  },
];

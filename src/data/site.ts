// ─────────────────────────────────────────────────────────────
// Your details. Everything on the home page is driven from here.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Ronah Abucheli',
  role: 'Full-Stack Developer',
  // Specialisation interests, shown under your name in the intro
  interests: 'Cybersecurity & applied machine learning',
  location: 'Nairobi, Kenya',
  avatar: '/images/avatar.jpg',
  // Wrap words in *asterisks* to set them in the serif italic accent.
  headline: 'I build *secure, practical* software, from payment platforms to machine-learning tools.',
  tagline:
    'Full-stack developer and final-year Informatics & Computer Science student at Strathmore University. I build secure, data-driven web applications with React, Next.js, Node.js, Spring Boot and PostgreSQL, with a focus on cybersecurity and applied machine learning.',
  currently: 'Open to graduate software roles · Graduating Dec 2026',
  focus: 'Full-stack development, security & applied ML',
  available: true, // shows the green "Available for work" badge
  email: 'ronahacheli@gmail.com',
  // Put a PDF at /public/resume.pdf and set this to '/resume.pdf' to show the "Download CV" button.
  resumeUrl: '',
  socials: [{ label: 'GitHub', url: 'https://github.com/Codex-r1' }],
};

export const about = [
  "I'm a full-stack developer with a strong interest in cybersecurity and applied machine learning. I've shipped production apps for real organisations, from an alumni society's membership and payments platform to a digital-safety learning app for young people, and I build them so they keep working, and stay safe, after launch day.",
  "My final-year project, Bean Link, pairs a Node.js marketplace with a Python machine-learning service that ranks farm-input packages from real bean field-trial data and explains each recommendation with SHAP.",
  'On the engineering side I work across React, Next.js, Node.js, Spring Boot and PostgreSQL, and I enjoy the hard parts of payments: M-Pesa, Stripe and PayPal integrations, idempotent orders and protection against duplicate callbacks. On the security side I hold the CCNA and Azure Fundamentals certifications, and I bring least privilege, role-based access control and sound cryptography (AES-GCM, SHA-256) into the apps I build.',
  "Outside of code I'm a Microsoft Learn Student Ambassador, a member of Strathmore's Cyber Security Club and a Young Leader with the Kenya Girl Guides Association, mentoring young people in digital literacy. I speak English and Swahili fluently, and French at an advanced level.",
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Java', 'Python', 'SQL', 'C++', 'HTML & CSS'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Responsive design'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'Spring Boot', 'Flask', 'REST APIs'] },
  { group: 'Data & cloud', items: ['PostgreSQL', 'Supabase', 'MySQL', 'MongoDB', 'Microsoft Azure', 'Vercel'] },
  { group: 'Payments', items: ['M-Pesa (Daraja)', 'Stripe', 'PayPal'] },
  {
    group: 'Security',
    items: ['Authentication', 'Role-based access control', 'Session management', 'AES-GCM & SHA-256', 'Secure design'],
  },
  { group: 'Networking & systems', items: ['TCP/IP', 'Routing & switching', 'VLANs & ACLs', 'Linux'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Figma'] },
];

export const experience: {
  title: string;
  org: string;
  period: string;
  points: string[];
}[] = [
  {
    title: 'Full-Stack Developer Intern',
    org: 'Pesira',
    period: 'Jan 2026 — Apr 2026',
    points: [
      'Built and maintained responsive React and Vite interfaces for an agribusiness platform.',
      'Contributed to Java Spring Boot backend services and REST API development.',
      'Turned product requirements into Figma designs and supported implementation across the stack.',
    ],
  },
  {
    title: 'Freelance Full-Stack Developer',
    org: 'Independent',
    period: '2024 — Present',
    points: [
      'Built an alumni and membership platform with Next.js, Supabase and PostgreSQL, with role-based access control and session management.',
      'Integrated M-Pesa, Stripe and PayPal alongside event ticketing, merchandise, shipping and Resend email workflows.',
      'Owned requirements, database architecture, API integration, Vercel deployment and domain configuration.',
    ],
  },
];

export const leadership: { title: string; org: string; period: string; note?: string }[] = [
  {
    title: 'Microsoft Learn Student Ambassador',
    org: 'Microsoft',
    period: 'Jul 2024 — Present',
    note: 'Facilitate peer learning and promote Azure cloud resources.',
  },
  {
    title: 'Young Leader',
    org: 'Kenya Girl Guides Association',
    period: 'Jan 2024 — Present',
    note: 'Digital literacy and youth mentorship.',
  },
  {
    title: 'Member',
    org: 'Strathmore University Cyber Security Club',
    period: '2024 — Present',
  },
];

export const education: { degree: string; school: string; period: string; note?: string }[] = [
  {
    degree: 'BSc Informatics & Computer Science',
    school: 'Strathmore University',
    period: 'Jul 2023 — Dec 2026',
    note: 'Coursework: data structures & algorithms, OOP, software engineering, databases, cryptography & computer security, computer networks, internet & mobile programming.',
  },
];

export const certifications: string[] = [
  'CCNA — Cisco Certified Network Associate',
  'Microsoft Azure Fundamentals',
  'Cisco NetAcad IT Fundamentals',
  'freeCodeCamp — Responsive Web Design',
  'freeCodeCamp — Back End Development and APIs',
];

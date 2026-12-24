// ─────────────────────────────────────────────────────────────
// Edit this file with your own details. Everything on the home
// page and resume section is driven from here.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Your Name',
  role: 'Software Developer',
  location: 'City, Country',
  avatar: '/images/avatar.jpg',
  // Wrap words in *asterisks* to set them in the serif italic accent.
  headline: 'I build *careful, useful* software for clients, communities and the classroom.',
  tagline:
    'I build reliable, well-crafted web applications — from client products in production to academic research projects.',
  currently: 'Open to new roles & freelance work',
  focus: 'Full-stack web, data & product engineering',
  available: true, // shows the green "Available for work" badge
  email: 'you@example.com',
  resumeUrl: '/resume.pdf', // drop your CV into /public/resume.pdf
  socials: [
    { label: 'GitHub', url: 'https://github.com/your-username' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/your-username' },
  ],
};

export const about = [
  "I'm a developer who enjoys turning messy, real-world problems into simple software. I've shipped projects for clients and organisations, and built a wide range of systems during my studies.",
  'I care about clean code, thoughtful UX, and software that keeps working after launch day.',
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'SQL'] },
  { group: 'Frontend', items: ['React', 'Astro', 'HTML & CSS', 'Tailwind'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'PostgreSQL', 'REST APIs'] },
  { group: 'Tools', items: ['Git', 'Docker', 'Linux', 'Figma'] },
];

export const experience: {
  title: string;
  org: string;
  period: string;
  points: string[];
}[] = [
  {
    title: 'Freelance Developer',
    org: 'Self-employed',
    period: '2024 — Present',
    points: [
      'Designed and built web apps for small businesses and organisations.',
      'Owned projects end to end: requirements, build, deployment and support.',
    ],
  },
  {
    title: 'Software Engineering Intern',
    org: 'Company Name',
    period: 'Jun 2023 — Sep 2023',
    points: ['Describe what you worked on and the impact it had.'],
  },
];

export const education: { degree: string; school: string; period: string }[] = [
  { degree: 'BSc Computer Science', school: 'University Name', period: '2021 — 2025' },
];

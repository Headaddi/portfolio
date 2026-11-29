export interface SkillGroup {
  group: string
  items: string[]
}

export interface Project {
  id: number
  title: string
  category: 'Frontend' | 'Mobile' | 'Full-Stack'
  stack: string
  badge?: string
  description: string
  bullets: string[]
  tags: string[]
  link: string
  linkLabel: string
  github?: string
}

export interface ExperienceItem {
  title: string
  company: string
  type?: string
  period: string
  bullets: string[]
}

export interface EducationItem {
  title: string
  org: string
  period: string
}

export const hero = {
  badge: 'Open to frontend and React Native roles, remote',
  greeting: "Hello, I'm",
  name: 'Ikenna',
  role: 'Frontend & React Native Developer',
  tagline:
    'I build React and Next.js web apps and React Native mobile apps, from property management software to a safety app live on Android.',
  primaryCta: { label: 'Get In Touch', href: '#contact' },
  secondaryCta: { label: 'Download CV', href: '/Ikenna_Asiegbulam_CV.pdf' },
}

export const about = {
  eyebrow: 'Background',
  title: 'About & Experience',
  subtitle: 'A quick look at who I am and how I build software.',
  heading: 'Frontend developer, web and mobile',
  text: "I'm a frontend developer in Lagos, Nigeria, building React and Next.js web apps and React Native apps for real users. I came to software from mechanical engineering, so I care about things that work reliably: loading and error states, forms that don't lose your input, and flows that hold up on slow connections. I'm comfortable working in a team, in Jira sprints, alongside designers and backend engineers.",
  facts: [
    { label: 'Focus', value: 'React, Next.js, React Native' },
    { label: 'Location', value: 'Lagos, NG (remote-friendly)' },
    { label: 'Availability', value: 'Open to remote and international roles' },
  ],
}

export const experience: ExperienceItem[] = [
  {
    title: 'Frontend Engineer',
    company: 'OurArea Smart Community',
    type: 'Remote',
    period: 'Sept 2025 — Present',
    bullets: [
      'Build UI features and fix bugs on a property management platform, in a team of six.',
      'Work in a Next.js, TypeScript and Tailwind CSS codebase with Auth0 authentication, planned and tracked in Jira.',
    ],
  },
  {
    title: 'React Native Developer',
    company: 'Meelow (mobile client project)',
    type: 'Project-based',
    period: '2026 · about four months',
    bullets: [
      'Built a two-factor authentication flow, receipt download and share, and bill payment screens connected to Paystack, alongside a senior developer, then handed the project over.',
      'Fixed data-validation and error-handling bugs and wrote backend requirement notes where the API had gaps.',
    ],
  },
  {
    title: 'DevOps Trainee',
    company: 'DiSEP 4.0 (Stanbic IBTC and TeKnowledge)',
    period: 'Jan — Mar 2025',
    bullets: [
      'Led my group and deployed a Docker container to Azure App Service for the capstone.',
    ],
  },
  {
    title: 'Frontend Intern',
    company: 'HNG Internship',
    period: 'Jun — Jul 2024',
    bullets: ['Built an e-commerce app in React with a UI/UX designer.'],
  },
  {
    title: 'Frontend Developer Intern',
    company: 'CognoRise InfoTech',
    period: 'Mar — Apr 2024',
    bullets: [],
  },
]

export const education: EducationItem[] = [
  {
    title: 'B.Tech, Mechanical Engineering',
    org: 'Rivers State University',
    period: '2017 — 2023',
  },
  {
    title: 'Microsoft Azure Developer Associate (AZ-204)',
    org: 'Microsoft',
    period: 'Earned May 2025 · Expired May 2026',
  },
]

export const skills: SkillGroup[] = [
  {
    group: 'Daily',
    items: [
      'React',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'React Native',
      'Expo',
      'TanStack Query',
      'Zod',
      'Git & GitHub',
    ],
  },
  {
    group: 'Working knowledge',
    items: ['Auth0', 'Jira', 'Docker', 'Azure', 'WordPress (basic, from training)'],
  },
]

export const projects: Project[] = [
  {
    id: 1,
    category: 'Frontend',
    stack: 'Next.js · TypeScript · Tailwind CSS',
    title: 'OurArea',
    badge: 'Private · Current',
    description:
      "A property management platform for landlords, property managers and tenants. I'm one of six on the team, building UI features and fixing bugs.",
    bullets: [
      'Build and ship interface features in a Next.js and TypeScript codebase',
      'Auth0 authentication, with work planned and tracked in Jira sprints',
    ],
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Auth0'],
    link: '',
    linkLabel: 'Visit site',
  },
  {
    id: 2,
    category: 'Mobile',
    stack: 'React Native · Expo · TypeScript',
    title: 'Meelow',
    badge: 'Live on Android · Handed over',
    description:
      'A safety and location-sharing app with live location, SOS alerts and in-app bill payments, live on Android. I spent about four months on it alongside a senior developer, then handed it over.',
    bullets: [
      'Built a two-factor authentication flow, receipt download and share, and bill payment screens connected to Paystack',
      'Debugged data-validation and error-handling issues, and wrote backend requirements where the API had gaps',
    ],
    tags: ['React Native', 'Expo', 'TanStack Query', 'Zod', 'NativeWind'],
    link: 'https://play.google.com/store/apps/details?id=com.meelowmobile.meelow',
    linkLabel: 'View on Google Play',
  },
  {
    id: 3,
    category: 'Full-Stack',
    stack: 'Next.js · TypeScript · Tailwind CSS',
    title: 'Mụta Ọrụ',
    badge: 'In progress',
    description:
      'A skills platform where tutors teach practical trades and graduates are listed in a public directory so clients can hire them. I designed the brand and am building the product.',
    bullets: [
      'Landing page, course listings, and separate tutor and student sign-in paths',
      'Brand system designed from scratch: name, logo and colour palette',
    ],
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    link: 'https://muta-oru.vercel.app',
    linkLabel: 'View live preview',
  },
]

export const projectFilters: Array<'All' | Project['category']> = [
  'All',
  'Frontend',
  'Mobile',
  'Full-Stack',
]

export const contact = {
  eyebrow: 'Contact',
  title: 'Get in touch',
  subtitle:
    "I'm open to full-time and contract roles, and happy to talk about a project. Let's talk.",
  heading: "Let's build something great",
  note: 'Prefer not to use forms? Reach out directly via email or phone.',
  email: 'asiegbulamikenna@gmail.com',
  phone: '+234 816 711 7929',
  phoneHref: 'tel:+2348167117929',
  location: 'Lagos, Nigeria',
  github: 'https://github.com/headaddi',
}

export const profile = {
  name: 'Ikenna Noble Asiegbulam',
  shortName: hero.name,
  role: hero.role,
  headline: hero.tagline,
  location: contact.location,
  email: contact.email,
  phone: contact.phone,
  phoneHref: contact.phoneHref,
  availability: hero.badge,
  resumeUrl: hero.secondaryCta.href,
  socials: {
    github: contact.github,
    linkedin: 'https://linkedin.com/in/ikenna-noble-asiegbulam',
    email: `mailto:${contact.email}`,
  },
}

export const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

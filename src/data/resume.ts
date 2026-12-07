export const profile = {
  name: 'Trevor Baily',
  location: 'Omaha, Nebraska',
  phone: '(402) 957-5167',
  email: 'tbaily24@hotmail.com',
  linkedin: 'https://www.linkedin.com/in/trevor-baily24',
  linkedinLabel: 'linkedin.com/in/trevor-baily24',
  resumeUrl: 'https://trevormbaily.github.io/resume/',
  resumeUrlLabel: 'trevormbaily.github.io/resume',
  headline:
    'Senior software engineer who gets teams using AI in real work. I teach engineers and non-technical colleagues with tailored demos, run a multi-agent Grok Bot setup, and ship Cursor-driven production migrations and cloud agent environments. Based in Omaha.',
  support:
    'At Auction Technology Group I work on Proxibid technology-stack consolidation into ATG\'s shared platform, from React and Next.js through .NET BFFs to Java and Spring on Kubernetes. I migrated a Classic ASP frontend to Next.js App Router with Cursor agents, using OpenAPI contracts, behavior parity tests, and stakeholder sync. I have trained ATG engineers on my Grok Bot skills and rules, and I teach AI by showing working demos first, then looking at a person\'s real workflow. I also build fast public demos, including Grok Bot Arcade and lot-to-3d. Co-founded Novi Capitis, a software consulting practice, with Jordan Schall.',
}

export const skillGroups = [
  {
    label: 'Frontend',
    items: [
      'React 19',
      'Next.js App Router',
      'TypeScript',
      'Vite',
      'Tailwind',
      'Three.js',
      'Design systems',
    ],
  },
  {
    label: 'Backend',
    items: [
      '.NET BFFs',
      'Java / Kotlin / Spring Boot',
      'Elasticsearch',
      'OpenAPI contracts',
      'Stored proc to API migrations',
    ],
  },
  {
    label: 'Quality',
    items: [
      'Vitest / Jest',
      'Playwright',
      'Coverage gates',
      'Static analysis',
    ],
  },
  {
    label: 'Platform',
    items: [
      'Kubernetes ingress',
      'NGINX',
      'Cloudflare',
      'AWS',
      'GitHub Actions',
      'Octopus Deploy',
      'Dynatrace / structured logs',
    ],
  },
  {
    label: 'AI enablement / agents',
    items: [
      'Teaching with tailored demos',
      'Multi-agent Grok Bot',
      'Cloud agent environments',
      'Cursor skills/rules',
      'MCP',
      'Agent workflows/loops',
      'Knowledge graphs/tag libraries',
    ],
  },
  {
    label: 'Product',
    items: [
      'Search and discovery',
      'A/B experiments',
      'Feature flags',
      'Marketplace UX',
    ],
  },
]

export type Role = {
  company: string
  location: string
  titles: { title: string; dates: string }[]
  bullets: string[]
}

export const roles: Role[] = [
  {
    company: 'Auction Technology Group (ATG)',
    location: 'Omaha, NE (remote)',
    titles: [
      { title: 'Senior Software Development Engineer', dates: 'Oct 2024 - Present' },
      { title: 'Software Development Engineer', dates: 'May 2022 - Oct 2024' },
    ],
    bullets: [
      'Focused on Proxibid technology-stack consolidation into ATG\'s shared platform. Migrated the user-facing Classic ASP frontend to Next.js App Router and a .NET BFF end-to-end using Cursor agents. Problem: brittle ASP with no contracts. Approach: OpenAPI-first contracts, a behavior parity test suite, and a stakeholder sync cadence. Result: shipped the migration with full parity and cleaner maintainability.',
      'Built cloud agent environments and reusable Cursor skills and rules for company repos. Teammates now use these skills and rules in their agent workflows across the organization.',
      'Trained other ATG engineers on my Grok Bot skills and rules. I teach AI enablement by showing what the tools can do with demos tailored to the person\'s work, then looking at their actual workflow and staying available to re-explain with real examples.',
      'Own search and discovery: React/Next.js UI, .NET BFF, Java/Spring search services, Elasticsearch on Kubernetes. App Router migrations with behavior parity.',
      'Quality systems for AI-assisted development. Vitest-first testing, strategic Playwright coverage, minimum coverage gates.',
      'Earlier as SDE: shipped payments system ahead of schedule. Maintained Spring Boot microservices and legacy Java/ASP. Contributed components to TypeScript UI library.',
    ],
  },
  {
    company: 'Novi Capitis LLC',
    location: 'Omaha, NE',
    titles: [{ title: 'Co-Founder / Software Consultant', dates: '2023 - Present' }],
    bullets: [
      'Partner software consulting with Jordan Schall and Chris Giitter. Full lifecycle client work in HIPAA-aware healthcare and pharma tech.',
      'Led full-stack development for Karry Labs (pharma client) through beta delivery: pharmacy and prescription flows, patient portals, AWS-backed systems in regulated healthcare software environment.',
      'Complete business and product lifecycle experience. Discovery through production delivery, stakeholder cadence, shipping in regulated context.',
    ],
  },
  {
    company: 'Priority Technologies LLC',
    location: '',
    titles: [{ title: 'Senior Frontend Developer', dates: 'Jul 2017 - May 2022' }],
    bullets: [
      'Modernized the frontend of an enterprise monolith (1.5M+ LOC) with Vue.js, Vuetify, Tailwind, and Pinia. Clearer UX, and the pages actually loaded faster.',
      'Sole frontend engineer on a state-based product from requirements to production in under six months.',
      'Led Struts 1 to Struts 2 migration as both PM and lead developer with thin knowledge transfer. Rolled out to all clients on time and under budget.',
      'Moved dependency management from manual ANT builds to Maven, including security reviews and library upgrades.',
      'Built the consumer-facing web presence that helped grow exposure and support acquisition. Integrated JasperSoft and HighCharts for embedded reporting.',
    ],
  },
]

export type Project = {
  name: string
  url?: string
  urlLabel?: string
  access?: string
  summary: string
  tags: string[]
}

export const projects: Project[] = [
  {
    name: 'Grok Bot Arcade',
    url: 'https://grokbot-pitch.trevor-m-baily.workers.dev/#arcade',
    urlLabel: 'grokbot-pitch.trevor-m-baily.workers.dev',
    summary:
      'A pitch site and arcade I built to teach Grok Bot use cases through games. It is how I show people what agents can do before we ever talk about their workflow.',
    tags: ['Grok Bot', 'AI enablement', 'Cloudflare Workers'],
  },
  {
    name: 'Fantasy Football Gameday Bot',
    url: 'https://x.ai/bot/6B5IpmXkFTsx0mYCX724E',
    urlLabel: 'x.ai/bot',
    summary:
      'A public Grok Bot template anyone can pick up: an ESPN fantasy hub across leagues with start/sit, trades, waivers, and scheduled gameday roster checks. It only alerts, never changes lineups, and setup never asks owners to paste ESPN cookies into chat.',
    tags: ['Grok Bot template', 'Scheduled routines', 'Agent guardrails'],
  },
  {
    name: 'lot-to-3d',
    url: 'https://lot-to-3d.pages.dev',
    urlLabel: 'lot-to-3d.pages.dev',
    summary:
      'Reconstructs 3D models from public Proxibid auction lot photos and shows them in a three.js viewer. A personal demo, not an ATG product, built on a non-commercial reconstruction license.',
    tags: ['Three.js', '3D reconstruction', 'Cloudflare Pages'],
  },
  {
    name: 'Retro Rumble',
    url: 'https://retro-rumble.trevor-m-baily.workers.dev',
    urlLabel: 'retro-rumble.trevor-m-baily.workers.dev',
    summary:
      'A quick multiplayer game for team retrospectives: drop wins, pains, and ideas, reveal, dot-vote, and export action items.',
    tags: ['Multiplayer', 'Cloudflare Workers', 'Team tooling'],
  },
  {
    name: 'This resume site',
    url: 'https://github.com/trevormbaily/resume',
    urlLabel: 'github.com/trevormbaily/resume',
    summary:
      'Vite, React, and Three.js resume with a generated print PDF, built and iterated with cloud agents.',
    tags: ['React', 'Three.js', 'GitHub Pages'],
  },
]

export const education = {
  school: 'University of Nebraska-Lincoln',
  dates: '2012 - 2016',
  degree: 'Bachelor of Business Administration (B.B.A.), Finance',
  note: 'Husker alum. Learned software the long way, mentors and a lot of practice, then made it my career.',
}

export const rolesWithoutNovi = roles.filter(
  (role) => role.company !== 'Novi Capitis LLC',
)

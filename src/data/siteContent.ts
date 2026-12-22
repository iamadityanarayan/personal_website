import type { IconType } from 'react-icons'
import {
  HiOutlineCircleStack,
  HiOutlineCodeBracket,
  HiOutlineCpuChip,
  HiOutlineRocketLaunch,
  HiOutlineWrenchScrewdriver,
} from 'react-icons/hi2'
import {
  SiBootstrap,
  SiCypress,
  SiDocker,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiGraphql,
  SiJest,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiRedis,
  SiRedux,
  SiStorybook,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  SiWebpack,
} from 'react-icons/si'

export const profile = {
  name: 'Adityanarayan Tiwari',
  role: 'Senior Full Stack Engineer',
  specialties: 'React.js · TypeScript · Node.js',
  location: 'Hyderabad, India',
  availability: 'Open to remote, in-office, and hybrid opportunities.',
  email: 'adityanarayant@outlook.com',
  phone: '+91 7347841115',
  linkedin: 'https://www.linkedin.com/in/adityanarayantiwari5/',
  github: 'https://github.com/iamadityanarayan',
  portfolio: 'https://adityanarayantiwari.netlify.app/',
  googleSkills:
    'https://www.skills.google/public_profiles/12792fb5-a545-4abc-97c8-edd4a7dbf8d8',
}

export const professionalSummary =
  'Senior Full Stack Engineer with 6 years of experience building scalable enterprise applications. I guide projects from planning and system architecture through implementation, taking end-to-end ownership of APIs, data layers, testing, performance, and release.'

export interface Expertise {
  title: string
  description: string
  icon: IconType
  highlights: string[]
}

export const expertise: Expertise[] = [
  {
    title: 'Frontend engineering',
    description:
      'Build responsive, accessible interfaces and reusable component systems for production applications.',
    icon: HiOutlineCodeBracket,
    highlights: ['React and TypeScript', 'Design systems', 'Responsive UI'],
  },
  {
    title: 'Full-stack product development',
    description:
      'Build end-to-end product features, from frontend workflows and APIs to authentication and data persistence.',
    icon: HiOutlineCircleStack,
    highlights: ['Node.js and Express', 'REST and GraphQL APIs', 'MongoDB and Redis'],
  },
  {
    title: 'System design and architecture',
    description:
      'Design maintainable component-based architectures, application flows, and technical solutions.',
    icon: HiOutlineCpuChip,
    highlights: ['System design', 'JWT and role-based access', 'API integration'],
  },
  {
    title: 'Performance and delivery',
    description:
      'Improve application performance and guide features through testing, collaboration, and release.',
    icon: HiOutlineRocketLaunch,
    highlights: ['35% faster module loads', 'Best page load around 2 seconds', 'CI/CD workflows'],
  },
  {
    title: 'Engineering leadership',
    description:
      'Lead engineering delivery through clear technical decisions, thoughtful reviews, and hands-on mentorship.',
    icon: HiOutlineWrenchScrewdriver,
    highlights: ['Led a 4-person team', 'Code reviews', 'Agile collaboration'],
  },
]

export interface Technology {
  name: string
  icon?: IconType
}

export interface TechnologyGroup {
  title: string
  icon: IconType
  items: Technology[]
}

export const technologyGroups: TechnologyGroup[] = [
  {
    title: 'Frontend and UI',
    icon: HiOutlineCodeBracket,
    items: [
      { name: 'React.js', icon: SiReact },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'React-Bootstrap', icon: SiBootstrap },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'Storybook', icon: SiStorybook },
      { name: 'Figma', icon: SiFigma },
      { name: 'Material UI' },
      { name: 'HTML5 / CSS3' },
    ],
  },
  {
    title: 'State and data',
    icon: HiOutlineCircleStack,
    items: [
      { name: 'Zustand' },
      { name: 'TanStack Query' },
      { name: 'Redux Toolkit', icon: SiRedux },
      { name: 'Context API' },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'Redis', icon: SiRedis },
    ],
  },
  {
    title: 'Backend and APIs',
    icon: HiOutlineCpuChip,
    items: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express.js', icon: SiExpress },
      { name: 'REST API design' },
      { name: 'GraphQL', icon: SiGraphql },
      { name: 'JWT authentication' },
      { name: 'System design' },
    ],
  },
  {
    title: 'Quality and delivery',
    icon: HiOutlineRocketLaunch,
    items: [
      { name: 'Docker', icon: SiDocker },
      { name: 'AWS' },
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Jest', icon: SiJest },
      { name: 'React Testing Library' },
      { name: 'Cypress', icon: SiCypress },
      { name: 'Vite', icon: SiVite },
      { name: 'Webpack', icon: SiWebpack },
      { name: 'CI/CD' },
    ],
  },
  {
    title: 'AI-assisted development',
    icon: HiOutlineCpuChip,
    items: [
      { name: 'GitHub Copilot' },
      { name: 'Kiro CLI' },
      { name: 'AI API integration' },
      { name: 'Generative AI' },
      { name: 'LLM fundamentals' },
    ],
  },
]

export interface Experience {
  role: string
  employer?: string
  period: string
  location?: string
  clients?: string
  highlights: string[]
}

export const experience: Experience[] = [
  {
    role: 'Career Break & Upskilling',
    employer: 'Freelancer',
    period: 'April 2026 – Present',
    location: 'Hyderabad, India',
    highlights: [
      'Took a planned break for family responsibilities while exploring freelance frontend opportunities.',
      'Completed Google Skills courses in Large Language Models and Generative AI, along with Anthropic’s AI Fluency course.',
      'Building MySpace, an AI-powered personal life dashboard with React, TypeScript, and Tailwind CSS.',
      'Available to join immediately.',
    ],
  },
  {
    role: 'Senior Software Engineer',
    employer: 'Qentelli Solutions Pvt. Ltd.',
    period: 'February 2022 – March 2026',
    location: 'Hyderabad, India',
    clients: 'Southwest Airlines, Deloitte, and Dental-Q',
    highlights: [
      'Owned the frontend architecture for OrthoQ, a greenfield dental practice application, establishing its technical foundation for state management and component design.',
      'Built dynamic, configurable forms and integrated a payment gateway for OrthoQ; designed Figma pages for system workflows, form handling, and pricing.',
      'Led a four-person team delivering IdeaBox, architecting end-to-end AI workflows and MongoDB-backed REST API integrations to automate complex enterprise innovation cycles.',
      'Built secure, multi-step payment workflows and dynamic data tables using Redux, Zustand, and TanStack Query to improve financial transaction reliability.',
      'Reduced module load times by 35% through code splitting, lazy loading, memoization, and TanStack Query caching.',
      'Partnered with a cross-functional team of eight to build complex booking flows for Southwest Airlines, achieving page load times as low as two seconds.',
      'Built daily and weekly flight status pages for Southwest Airlines.',
      'Mentored junior engineers and led code reviews, maintaining high coding standards and accessibility compliance.',
    ],
  },
  {
    role: 'Software Engineer',
    employer: 'Java R&D Pvt. Ltd.',
    period: 'November 2020 – January 2022',
    location: 'Bhopal, India',
    highlights: [
      'Developed scalable frontend applications with React and TypeScript, implementing robust state management and ensuring cross-browser compatibility.',
      'Integrated complex backend REST APIs and built automated tests to strengthen error recovery and data integrity across internal tools.',
      'Maintained a reusable UI component library, reducing new-feature development time by 20% through consistent, DRY implementations.',
      'Translated wireframes into interactive prototypes and ensured interfaces met modern accessibility standards.',
    ],
  },
  {
    role: 'Software Developer',
    employer: 'IOSYS Software India Pvt. Ltd.',
    period: 'August 2019 – January 2020',
    location: 'Bengaluru, India',
    highlights: [
      'Developed responsive web applications with HTML5, CSS3, and JavaScript, translating design mockups into pixel-accurate interfaces.',
      'Built cross-browser-compatible UI components, resolved legacy layout issues, and improved user engagement on mobile platforms.',
      'Collaborated with design teams to implement intuitive navigation and workflow automation for CMS-driven websites.',
      'Optimized frontend assets and stylesheets to improve site performance and search engine visibility.',
    ],
  },
]

export interface Project {
  title: string
  category: string
  description: string
  technologies: string[]
  image?: string
  outcome?: string
  status?: string
  url?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    title: 'MySpace',
    category: 'Personal life management dashboard',
    description:
      'A personal dashboard in active development that brings important information together in one private workspace, with AI-powered features.',
    technologies: [
      'React.js',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'AI',
    ],
    status: 'In active development',
    featured: true,
  },
  {
    title: 'IdeaBox',
    category: 'AI-integrated enterprise platform',
    description:
      'Led a four-person team in delivering two phases of IdeaBox, an AI-enabled enterprise platform. Owned end-to-end development across the frontend and backend, including REST APIs for complex workflows, JWT authentication, role-based access control, and Google AI API integrations.',
    technologies: [
      'React.js',
      'TypeScript',
      'Node.js',
      'Express',
      'MongoDB',
      'Docker',
      'Google AI API integration',
    ],
    outcome: 'Delivered two project phases',
    featured: true,
  },
  {
    title: 'Southwest Airlines',
    category: 'Enterprise booking and customer platform',
    description:
      'Owned three modules and end-to-end customer journeys within an eight-person team, from implementation and testing through release.',
    technologies: ['React.js', 'TypeScript', 'Bootstrap', 'Storybook', 'Cypress', 'AWS'],
    outcome: '35% faster module loads; best page load around 2 seconds',
    featured: true,
  },
  {
    title: 'OrthoQ',
    category: 'Dental practice web application',
    description:
      'Led the frontend architecture and end-to-end development, with an emphasis on reusable components and effective state management.',
    technologies: ['React.js', 'TypeScript', 'Material UI', 'React-Bootstrap', 'Zustand'],
    url: 'https://orthoq.com',
    featured: true,
  },
  {
    title: 'STAFFIT',
    category: 'Resource management system · Deloitte',
    description:
      'Delivered UI enhancements and resolved production issues for Deloitte’s workforce allocation system in collaboration with backend teams.',
    technologies: ['React.js', 'TypeScript', 'Bootstrap', 'REST APIs'],
  },
  {
    title: 'Personal portfolio',
    category: 'Developer portfolio',
    description:
      'Designed and deployed a personal portfolio using React.js and TypeScript.',
    technologies: ['React.js', 'TypeScript', 'Netlify'],
    url: 'https://adityanarayantiwari.netlify.app/',
  },
]

export const certifications = [
  {
    title: 'Introduction to Large Language Models',
    issuer: 'Google Skills',
    date: 'Oct 2026',
    url: profile.googleSkills,
  },
  {
    title: 'Introduction to Generative AI',
    issuer: 'Google Skills',
    date: 'Oct 2026',
    url: profile.googleSkills,
  },
  {
    title: 'AI Fluency: Framework & Foundations',
    issuer: 'Anthropic',
  },
  {
    title: 'Post Graduate Certificate in Full Stack Development',
    issuer: 'UpGrad',
  },
  {
    title: 'Accenture Developer Virtual Experience Program',
    issuer: 'Forage',
  },
  {
    title: 'The Bootstrap 4 Bootcamp',
    issuer: 'Udemy',
  },
]

export const education = {
  degree: 'Bachelor of Engineering, Electronics & Communications',
  institution: 'Rajiv Gandhi Technical University',
  period: 'Aug 2014 – May 2018',
}

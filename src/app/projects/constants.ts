import { ProjectCardProps } from './types'

export const projectsData: ProjectCardProps[] = [
  {
    id: 1,
    title: 'mestria',
    description:
      'Jiu-jitsu academy management platform with a web dashboard and a mobile app for students, instructors, and families.',
    image: '/mestria-home.webp',
    techs: ['React', 'Nextjs', 'Tailwindcss', 'SQL'],
    link: 'https://mestria.academy/'
  },
  {
    id: 2,
    title: 'fokuz',
    description:
      'Workspaces for managing team projects and tasks, with Ask Fokuz AI to turn requests into tasks and plan the week.',
    image: '/fokuz-home.webp',
    techs: ['Vue', 'Tailwindcss', 'Nuxt', 'Firebase'],
    link: 'https://fokuz.leocastro.me/'
  },
  {
    id: 3,
    title: 'crm-prototype',
    description:
      'Application to manage customer relationships and sales processes.',
    image: '/crm-prototype.png',
    techs: ['React', 'Tailwindcss', 'Nextjs', 'SQL'],
    link: 'https://crm-woad-five.vercel.app/'
  },
  {
    id: 4,
    title: 'crypto-dashboard',
    description: 'Cryptocurrency trading dashboard with real-time monitoring.',
    image: '/crypto-dashboard.png',
    techs: ['React', 'Vite', 'SCSS'],
    link: 'https://crypto-dashboard-beige-three.vercel.app/'
  }
]

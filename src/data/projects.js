export const projects = [
  {
    name: 'Almirah',
    tagline: 'E-commerce platform',
    description:
      'A shopping platform with categories, cart, wishlist and a Node/Express/MongoDB backend in progress.',
    stack: ['React', 'Tailwind CSS', 'React Router', 'Node.js', 'Express', 'MongoDB'],
    features: [
      'Responsive layout with mobile bottom navigation',
      'Category browsing and product listings',
      'Cart and wishlist using LocalStorage',
    ],
    status: 'In progress',
    image: '/screenshots/almirah.png',
    live: 'https://almirah-beta.vercel.app/',
    github: null, // add your repo URL
    featured: true,
  },
  {
    name: 'Noshly',
    tagline: 'Food ordering website',
    description: 'A frontend-focused food and restaurant interface.',
    stack: ['React', 'Tailwind CSS', 'React Router'],
    features: ['Reusable navbar', 'Consistent visual design'],
    status: 'Frontend complete', // change if not accurate
    image: '/screenshots/noshly.png',
    live: null,
    github: null,
    featured: true,
  },
  {
    name: 'Huddle',
    tagline: 'Community and chat application',
    description: 'A community platform with private chat, profiles and a dark theme.',
    stack: ['React', 'Node.js'],
    features: ['Community and chat routes', 'Profile routing', 'LocalStorage chat persistence'],
    status: 'Under development',
    image: '/screenshots/huddle.png',
    live: null,
    github: null,
    featured: true,
  },
  {
    name: 'WarNet',
    tagline: 'Offline communication, DAV Codefest 2025',
    description:
      'Built in a 48-hour hackathon to explore communication when normal internet infrastructure is unavailable.',
    stack: [], // add only what you actually used
    features: [],
    status: '2nd Runner-Up',
    image: '/screenshots/warnet.png',
    live: null,
    github: null,
    featured: true,
  },
  // Skycast, Cine Vault: add after you verify the details
]

export const achievements = [
  { title: 'Project Lead', org: 'Code for Change Birgunj', period: '25/26' },
  { title: '2nd Runner-Up', org: 'DAV Codefest 2025 (WarNet)', period: '2025' },
  { title: 'Project Lead', org: 'CodeFest Madhesh Pradesh 2026', period: '2026' },
  { title: 'IT Head', org: 'Nepalese Society, Surrey Students\' Union', period: '24/25' },
  { title: 'Secretary → Vice Secretary', org: 'BPC Tech Club', period: '' },
  { title: 'Host', org: 'BPC Techpreneurship 2025', period: '2025' },
]

export const skills = {
  Frontend: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'React Router'],
  'Backend (learning)': ['Node.js', 'Express', 'MongoDB', 'REST APIs'],
  Tools: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Axios'],
  'Currently learning': ['TypeScript', 'React Native', 'Expo'],
}
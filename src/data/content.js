// ─────────────────────────────────────────────────────────────
//  EDIT YOUR DETAILS HERE. Everything on the site reads from this file.
// ─────────────────────────────────────────────────────────────
import { Code2, Layout, Wrench } from 'lucide-react'

export const profile = {
  name: 'Almas Bagwan',
  roles: ['Aspiring Software Developer', 'Python Developer', 'Frontend Developer'],
  tagline: 'Turning ideas into interactive digital experiences.',
  resume: '/resume/Almas_Bagwan_Resume.pdf', // replace the file in public/resume/
  // Optional: path to a rigged .glb (e.g. '/assets/character.glb'). Leave null to use the built-in 3D character.
  characterModel: null,
}

export const links = {
  email: 'almaas2020bag@gmail.com',
  linkedin: 'https://www.linkedin.com/in/almas-bagwan',
  github: 'https://github.com/Almas-18',
}

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  text: "I'm an Electronics and Telecommunication Engineering graduate with a strong interest in software development. I enjoy building responsive web applications, working with Python, exploring data analytics, and learning new technologies. I love solving problems and turning ideas into practical applications.",
  education: [
    'B.E. Electronics and Telecommunication Engineering',
    "JSPM's Imperial College of Engineering & Research",
    'SPPU',
  ],
  graduation: '2026',
  cgpa: '7.62 / 10',
}

export const skills = [
  { title: 'Programming', icon: Code2, items: ['Python', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'SQL'] },
  { title: 'Frontend', icon: Layout, items: ['React.js', 'Next.js', 'Bootstrap', 'Tailwind CSS'] },
  { title: 'Tools', icon: Wrench, items: ['Git', 'GitHub', 'VS Code', 'REST APIs', 'MySQL', 'JSON'] },
]

export const experience = [
  {
    role: 'Frontend Developer Intern',
    company: 'IntraEdge Technologies',
    period: 'January 2025 – April 2025',
    points: [
      'Worked on frontend development.',
      'Created responsive web pages.',
      'Used HTML, CSS, JavaScript and React.',
      'Collaborated on a real estate website project.',
    ],
  },
  {
    role: 'Real Estate Property Consultant & Back Office Support',
    company: 'Propfind',
    period: 'June 2025 – December 2025',
    points: [
      'Maintained property and owner records using Excel.',
      'Assisted with client queries and administrative tasks.',
    ],
  },
]

// `image` is optional. Put a screenshot in public/assets and set e.g. image: '/assets/realestate.png'
export const projects = [
  {
    title: 'RaspiHome',
    description: 'AI-enabled smart home system with energy monitoring and vision-based security.',
    tech: ['Python', 'Raspberry Pi', 'Flask', 'OpenCV', 'TensorFlow', 'IoT'],
    accent: ['#8b5cf6', '#38bdf8'],
  },
  {
    title: 'Real Estate Landing Page',
    description: 'Responsive real estate website with 9+ pages.',
    tech: ['React', 'HTML', 'CSS', 'JavaScript', 'Tailwind CSS'],
    live: 'https://real-estate-brown-nu.vercel.app/',
    accent: ['#38bdf8', '#6366f1'],
  },
  {
    title: 'Contact Book Management System',
    description: 'Desktop app to add, view, search, update and delete contacts.',
    tech: ['Python', 'Tkinter', 'OOP', 'JSON'],
    github: 'https://github.com/Almas-18/Contact-Book',
    accent: ['#a78bfa', '#ec4899'],
  },
  {
    title: 'Product Admin Dashboard',
    description: 'Admin dashboard with a login screen, built on the DummyJSON REST API.',
    tech: ['React', 'Axios', 'REST API', 'DummyJSON'],
    live: 'https://productadmin-dashboard.netlify.app/login',
    accent: ['#22d3ee', '#8b5cf6'],
  },
  {
    title: 'Personal Portfolio',
    description: 'My personal portfolio website.',
    tech: ['React', 'Tailwind CSS'],
    live: 'https://almaasportfolio.netlify.app/',
    accent: ['#818cf8', '#38bdf8'],
  },
]

import { FaHtml5, FaCss3Alt } from 'react-icons/fa'
import {
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPython,
  SiWordpress,
  SiGit,
  SiGithub,
  SiVercel,
  SiTypescript,
} from 'react-icons/si'

const groups = [
  {
    label: 'Worked with',
    items: [
      { name: 'HTML5', icon: FaHtml5, color: '#e34f26' },
      { name: 'CSS3', icon: FaCss3Alt, color: '#1572b6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#f7df1e' },
      { name: 'React', icon: SiReact, color: '#61dafb' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38bdf8' },
      { name: 'Node.js', icon: SiNodedotjs, color: '#5fa04e' },
      { name: 'Express', icon: SiExpress, color: '#ffffff' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47a248' },
      { name: 'Python', icon: SiPython, color: '#3776ab' },
      { name: 'WordPress', icon: SiWordpress, color: '#21759b' },
      { name: 'Git', icon: SiGit, color: '#f05032' },
      { name: 'GitHub', icon: SiGithub, color: '#ffffff' },
      { name: 'Vercel', icon: SiVercel, color: '#ffffff' },
    ],
  },
  {
    label: 'Learning',
    items: [
      { name: 'TypeScript', icon: SiTypescript, color: '#3178c6' },
      { name: 'React Native', icon: SiReact, color: '#61dafb' },
    { name: 'NativeWind', icon: SiTailwindcss, color: '#38bdf8' },    ],
  },
]

const TechStack = () => {
  return (
    <div className="border-y border-line bg-surface py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6">
        {groups.map((group) => (
          <div key={group.label} className="flex flex-col items-center gap-4">
            <p className="text-xs uppercase tracking-widest text-muted">
              <span className="text-accent">//</span> {group.label}
            </p>

            <div className="flex flex-wrap justify-center gap-x-10 gap-y-6">
              {group.items.map((tech) => {
                const Icon = tech.icon
                return (
                  <div
                    key={tech.name}
                    title={tech.name}
                    aria-label={tech.name}
                    className="text-muted transition duration-300 hover:-translate-y-1 hover:text-(--tech-color)"
                    style={{ '--tech-color': tech.color }}
                  >
                    <Icon size={34} />
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TechStack
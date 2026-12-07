import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'

export default function ProjectCard({ project }) {
  const { name, tagline, description, stack, status, image, live, github } = project
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group overflow-hidden rounded-2xl border border-white/10 bg-surface hover:border-accent/60 transition"
    >
      <img src={image} alt={`${name} screenshot`} loading="lazy"
           className="h-52 w-full object-cover object-top" />
      <div className="p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-white">{name}</h3>
          <span className="rounded-full bg-accent/15 px-3 py-1 text-xs text-accent">{status}</span>
        </div>
        <p className="mt-1 text-sm text-gray-400">{tagline}</p>
        <p className="mt-3 text-sm">{description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {stack.map(t => (
            <span key={t} className="rounded-md bg-white/5 px-2 py-1 text-xs">{t}</span>
          ))}
        </div>
        <div className="mt-5 flex gap-4 text-sm">
          {live && <a href={live} target="_blank" rel="noreferrer"
            className="flex items-center gap-1 text-accent hover:underline"><ExternalLink size={16}/> Live</a>}
          {github && <a href={github} target="_blank" rel="noreferrer"
            className="flex items-center gap-1 hover:underline"><Github size={16}/> Code</a>}
        </div>
      </div>
    </motion.article>
  )
}
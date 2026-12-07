import { projects } from './data/projects'
import ProjectCard from './components/ProjectCard'

export default function App() {
  return (
    <main className="mx-auto max-w-6xl px-6">
      <section id="projects" className="py-24">
        <h2 className="mb-10 text-3xl font-bold text-white">Featured Projects</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {projects.filter(p => p.featured).map(p => (
            <ProjectCard key={p.name} project={p} />
          ))}
        </div>
      </section>
    </main>
  )
}
import Hero from '../components/Hero'
import TechStack from '../components/Techstack'

const Home = () => {
  return (
    <>
      <Hero />
      <TechStack />

      <section id="about" className="min-h-screen scroll-mt-20">
        About
      </section>
      <section id="skills" className="min-h-screen scroll-mt-20">
        Skills
      </section>
      <section id="projects" className="min-h-screen scroll-mt-20">
        Projects
      </section>
      <section id="achievements" className="min-h-screen scroll-mt-20">
        Achievements
      </section>
      <section id="contact" className="min-h-screen scroll-mt-20">
        Contact
      </section>
    </>
  )
}

export default Home
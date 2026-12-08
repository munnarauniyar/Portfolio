import { useEffect, useState } from 'react'

const roles = [
  'Web Developer',
  'React Developer',
  'Mobile App Developer',
]

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]

    let delay = deleting ? 40 : 80
    if (!deleting && text === current) delay = 1500 // pause on a full word
    if (deleting && text === '') delay = 400 // pause before the next word

    const timeout = setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true)
      } else if (deleting && text === '') {
        setDeleting(false)
        setRoleIndex((i) => (i + 1) % roles.length)
      } else {
        setText(current.slice(0, text.length + (deleting ? -1 : 1)))
      }
    }, delay)

    return () => clearTimeout(timeout)
  }, [text, deleting, roleIndex])

  return (
    <section className="dot-grid">
      <div className="mx-auto flex min-h-[calc(100vh-130px)] max-w-6xl flex-col items-center justify-center px-6 text-center">
        <p className="text-lg text-accent">Hello World!</p>

        <h1 className="mt-4 text-4xl font-bold text-white md:text-6xl">
          I'm Munna
        </h1>

        <p className="mt-4 h-8 text-xl text-text md:text-2xl">
          {text}
          <span className="animate-pulse text-accent">|</span>
        </p>

        <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted">
          I build digital experiences that turn ideas into functional, intuitive, and user-friendly products. Focused on thoughtful design, practical solutions, and continuous growth as a developer.
        </p>

        <div className="mt-10 flex gap-4">
          <a
            href="#projects"
            className="rounded-md bg-accent px-6 py-3 text-sm font-medium text-bg transition hover:opacity-90"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="rounded-md border border-accent px-6 py-3 text-sm font-medium text-accent transition hover:bg-accent/10"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
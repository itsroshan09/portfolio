
import { Code2, Database, Layers3, Workflow } from 'lucide-react'

const principles = [
  {
    icon: Code2,
    title: 'Clean backend design',
    description:
      'Building structured applications with Java, Spring Boot, REST APIs and maintainable code.',
  },
  {
    icon: Database,
    title: 'Reliable data management',
    description:
      'Working with relational databases, data modelling, JDBC, transactions, schema evolution and database migration workflows.',
  },
  {
    icon: Layers3,
    title: 'Full-stack thinking',
    description:
      'Connecting backend services with responsive, practical interfaces using React and TypeScript.',
  },
  {
    icon: Workflow,
    title: 'Continuous improvement',
    description:
      'Learning through hands-on projects, testing, debugging and modern development workflows.',
  },
]

function About() {
  return (
    <section id="about" className="section-padding scroll-mt-20">
      <div className="container">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
            About me
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Engineering with purpose.
          </h2>
          <p className="mt-5 leading-8 text-slate-400">
            I'm a Computer Engineering student who enjoys turning ideas into
            practical software. My primary focus is Java backend development
            with Spring Boot, REST APIs, authentication and relational
            databases. I also work with React and TypeScript to build
            full-stack applications. Through DBVerse, our team is developing
            database version control for PostgreSQL, with my contributions
            focused on branch merging, schema evolution, performance
            engineering and reliability.
          </p>
          <p className="mt-4 leading-8 text-slate-400">
            I value understanding how systems work, writing maintainable code
            and improving through implementation. I enjoy solving problems
            across the application stack—from database design and backend
            logic to user-facing workflows.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {principles.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-blue-400/30 hover:bg-white/[0.05]"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                <Icon size={22} />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">
                {title}
              </h3>
              <p className="text-sm leading-7 text-slate-400">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About

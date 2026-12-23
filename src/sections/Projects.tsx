
import {
  GitBranch,
  Server,
  Database,
  BrainCircuit,
  GraduationCap,
  Activity,
  ArrowUpRight,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type FeaturedProject = {
  name: string
  category: string
  icon: LucideIcon
  repoUrl: string
  secondaryLink: { href: string; label: string }
  description: string
  highlights: string[]
  technologies: string[]
  architecture: { label: string; connector?: string }[]
  metrics?: { value: string; label: string }[]
  metricsNote?: string
}

const featuredProjects: FeaturedProject[] = [
  {
    name: 'DevOpsHub',
    icon: Server,
    category: 'FEATURED PROJECT',
    repoUrl: 'https://github.com/itsroshan09/DevOpsHub',
    secondaryLink: { href: 'https://devopshub-seven.vercel.app/dashboard', label: 'Live Demo' },
    description:
      'An engineering incident management platform designed to help teams report, assign, investigate and resolve incidents through a structured workflow.',
    highlights: [
      'Designed REST APIs for incident and service management.',
      'Implemented JWT authentication with ADMIN, RESPONDER and VIEWER roles.',
      'Built incident lifecycle workflows, investigation updates and activity history.',
      'Used PostgreSQL, Spring Data JPA and Flyway for persistence and migrations.',
      'Added filtering, pagination, validation and dashboard summaries.',
      'Developed a React + TypeScript frontend for incident workflows.',
      'Added automated tests and CI workflows.',
    ],
    technologies: [
      'Java 21',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'Spring Data JPA',
      'PostgreSQL',
      'Flyway',
      'React',
      'TypeScript',
      'JUnit 5',
      'Docker',
      'GitHub Actions',
    ],
    architecture: [
      { label: 'React + TypeScript', connector: '↓ REST API' },
      { label: 'Spring Boot + Spring Security', connector: '↓ JPA' },
      { label: 'PostgreSQL + Flyway' },
    ],
    metrics: [
      { value: '177', label: 'Passing tests' },
      { value: 'Live', label: 'Frontend demo' },
    ],
    metricsNote: 'Reported test count; see the repository for current CI results.',
  },
  {
    name: 'DBVerse',
    category: 'FEATURED TEAM PROJECT · FINAL YEAR · v0.6.0',
    icon: Database,
    repoUrl: 'https://github.com/BaranguleSHAMBHU/DBVerse-CLI',
    secondaryLink: {
      href: 'https://github.com/BaranguleSHAMBHU/DBVerse-CLI/actions',
      label: 'CI & Test Results',
    },
    description:
      'A Git-inspired database version control system for PostgreSQL. DBVerse tracks row and schema history, creates isolated database branches, merges changes and supports selective recovery without replacing the database engine.',
    highlights: [
      'Implemented three-way branch merging, column-level conflict detection and transactional merge execution.',
      'Developed history-aware schema evolution for supported column additions, renames and datatype widening.',
      'Implemented schema-aware historical comparisons and merge compatibility validation.',
      'Optimized merge and recovery workflows using repeatable PostgreSQL benchmarks.',
      'Hardened repository integrity, locking and transactional recovery safeguards.',
      'Implemented cross-platform CI/CD, regression verification and distribution packaging.',
    ],
    technologies: [
      'Java 21',
      'PostgreSQL 16+',
      'JDBC',
      'Picocli',
      'SHA-256',
      'Maven',
      'JUnit 5',
      'Docker',
      'GitHub Actions',
    ],
    architecture: [
      { label: 'Picocli command-line interface', connector: '↓ Application services' },
      { label: 'History, schema, merge & recovery engines', connector: '↓ JDBC + local storage' },
      { label: 'PostgreSQL + content-addressed repository' },
    ],
    metrics: [
      { value: '699/699', label: 'Regression tests passed' },
      { value: '100K', label: 'Rows benchmarked' },
      { value: '8.30s → 4.27s', label: 'Merge apply median' },
      { value: '4.31s → 2.60s', label: 'Recovery apply median' },
    ],
    metricsNote:
      'Median timings from isolated 100,000-row workloads. Core CLI and production engineering are complete; remote collaboration is planned.',
  },
]

const otherProjects = [
  {
    name: 'DisasterVision AI',
    category: 'TEAM PROJECT · IEEE IAMPro’26',
    repoUrl: 'https://github.com/itsroshan09/disastervision',
    description:
      'A team project exploring disaster damage assessment using satellite imagery. Contributed to frontend components and user workflows while collaborating on requirements and system architecture.',
    technologies: ['React', 'TypeScript', 'JavaScript', 'Python', 'FastAPI'],
    icon: BrainCircuit,
  },
  {
    name: 'CollegePro',
    category: 'INDUSTRIAL TRAINING PROJECT',
    repoUrl: 'https://github.com/itsroshan09/collegepro',
    liveUrl: 'https://roshan09.pythonanywhere.com/',
    description:
      'A college management web application developed during industrial training, with CRUD workflows, application logic and database integration.',
    technologies: ['Python', 'Django', 'MySQL', 'HTML', 'CSS', 'Bootstrap'],
    icon: GraduationCap,
  },
  {
    name: 'Clonus',
    category: 'DIGITAL HEALTH TWIN PROTOTYPE',
    repoUrl: 'https://github.com/itsroshan09/clonus',
    description:
      'A digital health twin prototype developed with Django and web technologies. The project demonstrates an early-stage implementation of a digital health application concept.',
    technologies: ['Python', 'Django', 'HTML', 'CSS'],
    icon: Activity,
  },
]

function Projects() {
  return (
    <section id="projects" className="section-padding scroll-mt-20">
      <div className="container">
        {/* Section heading */}
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
            Selected work
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Projects built through practice.
          </h2>

          <p className="mt-4 leading-7 text-slate-400">
            A selection of projects where I've applied programming,
            problem-solving and software development concepts.
          </p>
        </div>

        {/* Featured projects */}
        <div className="space-y-6">
          {featuredProjects.map((featuredProject) => {
            const Icon = featuredProject.icon

            return (
              <article key={featuredProject.name} className="overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-blue-500/[0.10] via-white/[0.035] to-violet-500/[0.07]">
                <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:p-10">
                  <div>
                    <p className="mb-4 text-xs font-bold tracking-[0.2em] text-blue-300">
                      {featuredProject.category}
                    </p>

                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-400/10 text-blue-300">
                        <Icon size={25} />
                      </div>

                      <a
                        href={featuredProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-2 text-2xl font-bold text-white transition hover:text-blue-400 sm:text-3xl"
                      >
                        {featuredProject.name}
                        <ArrowUpRight
                          size={22}
                          className="text-blue-400 opacity-70 transition group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </a>
                    </div>

                    <p className="max-w-xl leading-7 text-slate-300">
                      {featuredProject.description}
                    </p>

                    <h4 className="mb-3 mt-8 text-sm font-semibold text-white">
                      What I implemented
                    </h4>

                    <ul className="space-y-3">
                      {featuredProject.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-sm leading-6 text-slate-400"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    {/* Project links */}
                    <div className="mt-8 flex flex-wrap gap-3">
                      <a
                        href={featuredProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.05] px-4 py-3 text-sm font-medium text-white transition hover:border-blue-400/50 hover:bg-white/10"
                      >
                        <GitBranch size={17} />
                        GitHub Source
                        <ArrowUpRight size={15} />
                      </a>

                      <a
                        href={featuredProject.secondaryLink.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
                      >
                        {featuredProject.secondaryLink.label}
                        <ArrowUpRight size={16} />
                      </a>
                    </div>
                  </div>

                  {/* Technology and architecture */}
                  <div className="flex flex-col justify-center rounded-2xl border border-white/10 bg-[#090e19]/70 p-6 sm:p-7">
                    <p className="mb-5 text-sm font-semibold text-white">
                      Technology stack
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {featuredProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-blue-300/15 bg-blue-400/[0.07] px-3 py-2 text-sm text-blue-100"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Architecture
                      </p>

                      {featuredProject.architecture.map(({ label, connector }) => (
                        <div key={label} className="mt-2 first:mt-3">
                          <p className="text-sm text-slate-300">{label}</p>
                          {connector && (
                            <p className="mt-1 text-xs text-blue-400">{connector}</p>
                          )}
                        </div>
                      ))}
                    </div>

                    {featuredProject.metrics && (
                      <div className="mt-8">
                        <p className="mb-3 text-sm font-semibold text-white">
                          Verified engineering metrics
                        </p>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {featuredProject.metrics.map(({ value, label }) => (
                            <div
                              key={label}
                              className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                            >
                              <p className="text-lg font-bold tabular-nums text-blue-300">
                                {value}
                              </p>
                              <p className="mt-1 text-xs leading-5 text-slate-400">
                                {label}
                              </p>
                            </div>
                          ))}
                        </div>
                        {featuredProject.metricsNote && (
                          <p className="mt-3 text-xs leading-5 text-slate-500">
                            {featuredProject.metricsNote}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {/* Supporting projects */}
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {otherProjects.map(
            ({ name, category, repoUrl, liveUrl, description, technologies, icon: Icon }) => (
              <article
                key={name}
                className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-blue-400/30"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/10 text-violet-300">
                    <Icon size={22} />
                  </div>

                  <GitBranch size={19} className="text-slate-600" />
                </div>

                <p className="mb-2 text-[10px] font-bold tracking-[0.15em] text-blue-400">
                  {category}
                </p>

                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mb-3 inline-flex w-fit items-center gap-2 text-xl font-semibold text-white transition hover:text-blue-400"
                >
                  {name}
                  <ArrowUpRight
                    size={17}
                    className="opacity-60 transition group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>

                <p className="flex-1 text-sm leading-7 text-slate-400">
                  {description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 px-2.5 py-1.5 text-xs text-slate-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Supporting project links */}
                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
                  <a
                    href={repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-blue-400"
                  >
                    <GitBranch size={16} />
                    Source Code
                    <ArrowUpRight size={14} />
                  </a>

                  {liveUrl && (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 transition hover:text-blue-300"
                    >
                      Live Demo
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  )
}

export default Projects


import {
  Code2,
  Server,
  Monitor,
  Database,
  TestTube2,
  Wrench,
} from 'lucide-react'

const skillGroups = [
  {
    icon: Code2,
    title: 'Programming Languages',
    skills: ['Java', 'SQL', 'JavaScript', 'TypeScript', 'Python', 'C / C++'],
  },
  {
    icon: Server,
    title: 'Backend Development',
    skills: [
      'Java 21',
      'JDBC',
      'Picocli',
      'Spring Boot',
      'Spring MVC',
      'Spring Data JPA',
      'Hibernate',
      'Spring Security',
      'JWT',
      'REST APIs',
      'Bean Validation',
    ],
  },
  {
    icon: Monitor,
    title: 'Frontend Development',
    skills: [
      'React',
      'TypeScript',
      'JavaScript ES6+',
      'HTML5',
      'CSS3',
      'Bootstrap',
      'Tailwind CSS',
    ],
  },
  {
    icon: Database,
    title: 'Databases',
    skills: [
      'PostgreSQL',
      'MySQL',
      'SQLite',
      'Firebase',
      'Database Design',
      'Database Transactions',
      'Schema Evolution',
      'Database Version Control',
      'Flyway',
    ],
  },
  {
    icon: TestTube2,
    title: 'Testing & Quality',
    skills: [
      'JUnit 5',
      'Mockito',
      'Spring Boot Test',
      'Unit Testing',
      'Integration Testing',
      'Performance Benchmarking',
      'API Testing',
      'Debugging',
    ],
  },
  {
    icon: Wrench,
    title: 'Tools & Core Concepts',
    skills: [
      'Maven',
      'Git',
      'GitHub',
      'GitHub Actions',
      'Docker',
      'Docker Compose',
      'Postman',
      'IntelliJ IDEA',
      'VS Code',
      'OOP',
      'DSA',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
    ],
  },
]

function Skills() {
  return (
    <section id="skills" className="section-padding scroll-mt-20">
      <div className="container">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
            Technical skills
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Tools I use to build software.
          </h2>
          <p className="mt-4 leading-7 text-slate-400">
            Technologies and concepts I've worked with through coursework,
            hands-on projects and development practice.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {skillGroups.map(({ icon: Icon, title, skills }) => (
            <article
              key={title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                  <Icon size={20} />
                </div>
                <h3 className="font-semibold text-white">{title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills

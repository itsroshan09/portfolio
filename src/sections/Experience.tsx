import { BriefcaseBusiness } from 'lucide-react'

const experiences = [
  {
    role: 'SIGHT Secretary',
    company: 'IEEE Pune Section SIGHT Chapter',
    period: 'Feb 2026 – Present',
    type: 'IEEE Volunteer Leadership',
    description:
      'Volunteer leadership role as Secretary of the IEEE Pune Section Special Interest Group on Humanitarian Technology (SIGHT) Chapter.',
    contributions: [],
    technologies: [],
  },
  {
    role: 'Project Intern – IAMPro’26',
    company: 'IEEE Computer Society Bangalore Chapter',
    period: 'Apr 2026 – Jul 2026',
    type: 'Collaborative Team Project',
    description:
      'Worked as part of a four-member team on DisasterVision AI, a project focused on disaster damage assessment using satellite imagery.',
    contributions: [
      'Implemented frontend components and user workflows using React and TypeScript.',
      'Collaborated on requirements analysis and application architecture.',
      'Worked with teammates to connect frontend workflows with the planned backend services.',
      'Participated in collaborative development under industry mentorship.',
    ],
    technologies: ['React', 'TypeScript', 'JavaScript', 'Python', 'FastAPI', 'Git'],
  },
  {
    role: 'Java Full Stack Developer Intern',
    company: 'EduSkills Foundation',
    period: 'Jan 2026 – Mar 2026',
    type: 'Remote Internship',
    description:
      'Completed a remote internship focused on Java full-stack development.',
    contributions: [],
    technologies: ['Java', 'JavaServer Pages (JSP)'],
  },
  {
    role: 'Cloud Game Development',
    company: 'Amazon Web Services (AWS)',
    period: 'Oct 2025 – Dec 2025',
    type: 'Remote Internship / Training',
    description:
      'Completed a remote learning experience focused on cloud game development with AWS.',
    contributions: [],
    technologies: ['AWS', 'Cloud Game Development'],
  },
  {
    role: 'Web Developer Trainee',
    company: 'Sumago Infotech Pvt. Ltd., Nashik',
    period: '7 Jun 2023 – 22 Jul 2023',
    type: 'Industrial Training',
    description:
      'Completed web development training and contributed to CollegePro, a college management web application.',
    contributions: [
      'Developed application features using Python and Django.',
      'Implemented CRUD operations and application workflows.',
      'Worked with MySQL for database integration.',
      'Practised debugging and frontend integration using HTML, CSS, Bootstrap and JavaScript.',
    ],
    technologies: ['Python', 'Django', 'MySQL', 'HTML', 'CSS', 'Bootstrap', 'JavaScript'],
  },
]

function Experience() {
  return (
    <section id="experience" className="section-padding scroll-mt-20">
      <div className="container">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
            Experience
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Learning by building with teams.
          </h2>
          <p className="mt-4 leading-7 text-slate-400">
            My practical experience through internships, collaborative projects,
            open-source contribution, volunteer leadership and industrial training.
          </p>
        </div>

        <div className="relative ml-2 space-y-8 border-l border-white/10 pl-7 sm:ml-4 sm:pl-10">
          {experiences.map((experience) => (
            <article key={experience.role} className="relative">
              <span className="absolute -left-[34px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-blue-400 bg-[#090e19] sm:-left-[47px]">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
              </span>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="mb-3 flex items-center gap-2 text-blue-400">
                      <BriefcaseBusiness size={18} />
                      <span className="text-xs font-semibold uppercase tracking-wider">
                        {experience.type}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white sm:text-2xl">
                      {experience.role}
                    </h3>

                    <p className="mt-2 font-medium text-slate-300">
                      {experience.company}
                    </p>
                  </div>

                  <span className="w-fit shrink-0 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-400">
                    {experience.period}
                  </span>
                </div>

                <p className="mt-5 leading-7 text-slate-400">
                  {experience.description}
                </p>

                {experience.contributions.length > 0 && (
                  <ul className="mt-5 space-y-3">
                    {experience.contributions.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-sm leading-6 text-slate-400"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                {experience.technologies.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {experience.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 px-2.5 py-1.5 text-xs text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience

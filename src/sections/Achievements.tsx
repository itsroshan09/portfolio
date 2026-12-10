
import { Trophy, Medal, Users } from 'lucide-react'

const achievements = [
  {
    title: '2nd Place – CodeZila Hackathon',
    organization: 'Vishwakarma Institute of Technology, Pune',
    description:
      'Secured second place through collaborative problem-solving and project development.',
    icon: Medal,
  },
  {
    title: 'Best Team Award – CodeVerse',
    organization: 'Vishwakarma Institute of Technology, Pune',
    description:
      'Recognized with the Best Team Award at a 24-hour hackathon.',
    icon: Trophy,
  },
  {
    title: 'Best Performing Team – IEEEXtreme 19.0',
    organization: 'MMIT Pune',
    description:
      'Recognized as the best-performing team at the institute level.',
    icon: Users,
  },
]

function Achievements() {
  return (
    <section id="achievements" className="section-padding scroll-mt-20">
      <div className="container">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
            Achievements
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Milestones worth sharing.
          </h2>
          <p className="mt-4 leading-7 text-slate-400">
            Recognition earned through teamwork, competitive programming and
            practical project development.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {achievements.map(({ title, organization, description, icon: Icon }) => (
            <article
              key={title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-blue-400/30"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400/10 text-amber-300">
                <Icon size={24} />
              </div>

              <h3 className="text-lg font-semibold leading-7 text-white">
                {title}
              </h3>

              <p className="mt-2 text-sm text-blue-400">
                {organization}
              </p>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Achievements

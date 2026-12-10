
import { GraduationCap, Award } from 'lucide-react'

const education = [
  {
    degree: 'Bachelor of Engineering – Computer Engineering',
    institution: 'Marathwada Mitra Mandal Institute of Technology, Pune',
    university: 'Savitribai Phule Pune University',
    period: '2024 – 2027 (Expected)',
    result: '9.28 / 10',
    resultLabel: 'Current CGPA',
  },
  {
    degree: 'Diploma – Computer Engineering',
    institution: 'Government Polytechnic, Jalgaon',
    university: 'Maharashtra State Board of Technical Education',
    period: '2021 – 2024',
    result: '87.89%',
    resultLabel: 'Final Percentage',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Pratap Vidya Mandir, Chopda, Jalgaon',
    university: 'Maharashtra State Board',
    period: '2021',
    result: '96%',
    resultLabel: 'Percentage',
  },
]

function Education() {
  return (
    <section id="education" className="section-padding scroll-mt-20">
      <div className="container">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
            Education
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Academic foundation.
          </h2>
          <p className="mt-4 leading-7 text-slate-400">
            My academic journey in Computer Engineering, with a focus on
            building strong technical fundamentals.
          </p>
        </div>

        <div className="grid gap-5">
        {education.map((item) => (
            <article
              key={item.degree}
              className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7"
            >
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                  <GraduationCap size={24} />
                </div>

                <div>
                  <h3 className="font-semibold leading-6 text-white">
                    {item.degree}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {item.institution}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {item.university}
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    {item.period}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:min-w-36">
                <Award size={21} className="text-blue-400" />
                <div>
                  <p className="text-lg font-bold tabular-nums text-white">
                    {item.result}
                  </p>
                  <p className="text-xs text-slate-500">
                    {item.resultLabel}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education

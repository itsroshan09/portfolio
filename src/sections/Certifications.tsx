import { Award } from 'lucide-react'

const credentials = [
  {
    title: 'IAMPro’26 Internship Completion',
    issuer: 'IEEE Computer Society Bangalore Chapter',
    detail: 'Completed internship · April–July 2026',
  },
  {
    title: 'MongoDB Java Developer Path',
    issuer: 'MongoDB University',
    detail: 'Completed learning path · 12 of 12 units · Not an associate certification',
  },
]

export default function Certifications() {
  return (
    <section id="certifications" className="section-padding scroll-mt-20">
      <div className="container">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
          Certifications & Learning
        </p>
        <h2 className="mb-8 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Professional development.
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {credentials.map((credential) => (
            <article key={credential.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <Award size={24} className="mb-4 text-blue-400" />
              <h3 className="text-lg font-semibold text-white">{credential.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{credential.issuer}</p>
              <p className="mt-3 text-sm leading-6 text-slate-400">{credential.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

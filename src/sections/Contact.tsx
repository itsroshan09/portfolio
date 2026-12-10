import {
  Mail,
  Phone,
  MapPin,
  GitBranch,
  ArrowUpRight,
  BriefcaseBusiness
} from 'lucide-react'

function Contact() {
  return (
    <section id="contact" className="section-padding scroll-mt-20">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-blue-500/[0.12] via-white/[0.035] to-violet-500/[0.10] p-7 sm:p-10 lg:p-14">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
                Get in touch
              </p>

              <h2 className="max-w-xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Have an opportunity or an interesting idea?
              </h2>

              <p className="mt-5 max-w-lg leading-8 text-slate-400">
                I'm interested in software development opportunities,
                internships and collaborative projects. Feel free to reach
                out.
              </p>

              <a
                href="mailto:patilroshankishor@gmail.com"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500"
              >
                <Mail size={18} />
                Let's talk
                <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="space-y-4">
              <a
                href="mailto:patilroshankishor@gmail.com"
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#090e19]/50 p-4 transition hover:border-blue-400/40"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                  <Mail size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs text-slate-500">Email</p>
                  <p className="break-all text-sm font-medium text-white">
                    patilroshankishor@gmail.com
                  </p>
                </div>

                <ArrowUpRight size={16} className="text-slate-500" />
              </a>

              <a
                href="tel:+918788889269"
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#090e19]/50 p-4 transition hover:border-blue-400/40"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                  <Phone size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs text-slate-500">Phone</p>
                  <p className="text-sm font-medium text-white">
                    +91 8788889269
                  </p>
                </div>

                <ArrowUpRight size={16} className="text-slate-500" />
              </a>

              <a
                href="https://github.com/itsroshan09"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#090e19]/50 p-4 transition hover:border-blue-400/40"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                 <GitBranch size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs text-slate-500">GitHub</p>
                  <p className="text-sm font-medium text-white">
                    github.com/itsroshan09
                  </p>
                </div>

                <ArrowUpRight size={16} className="text-slate-500" />
              </a>
<a
  href="https://www.linkedin.com/in/roshan-patil-dev/"
  target="_blank"
  rel="noopener noreferrer"
  className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-blue-400/40 hover:bg-white/[0.06]"
>
  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
    <BriefcaseBusiness size={20} />
  </div>

  <div>
     <p className="text-xs text-slate-500">LinkedIn</p>
    
     <p className="text-sm font-medium text-white">
                   linkedin.com/in/roshan-patil-dev
                  </p>
  </div>
</a>
              <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#090e19]/50 p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                  <MapPin size={20} />
                </div>

                <div>
                  <p className="text-xs text-slate-500">Location</p>
                  <p className="text-sm font-medium text-white">
                    Pune, Maharashtra, India
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

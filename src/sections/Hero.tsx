
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  MapPin,
  Code2,
} from 'lucide-react'

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] overflow-hidden"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-violet-600/10 blur-[140px]" />

      <div className="container section-padding relative z-10 flex min-h-[90vh] items-center">
        <div className="grid w-full items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">

          {/* Left: Introduction */}
          <div className="order-2 lg:order-1">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/5 px-4 py-2 text-sm text-blue-300">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              Available for Software Development Opportunities
            </div>

            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
              Hello, I'm
            </p>

            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Building reliable software,
              <span className="block bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                one system at a time.
              </span>
            </h1>

            <h2 className="mt-6 text-lg font-semibold text-slate-200 sm:text-xl">
              Java Backend & Full-Stack Developer
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              Computer Engineering student passionate about building
              reliable backend systems and full-stack applications.
              I work with Java, Spring Boot, REST APIs, relational
              databases, and modern frontend technologies. My projects
              include DevOpsHub, an incident management platform, and DBVerse,
              a Git-inspired database version control system for PostgreSQL.
            </p>

            {/* Location */}
            <div className="mt-5 flex items-center gap-2 text-sm text-slate-400">
              <MapPin size={17} className="text-blue-400" />
              Pune, Maharashtra, India
            </div>

            {/* Technology tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                'Java',
                'Spring Boot',
                'REST APIs',
                'PostgreSQL',
                'React',
                'TypeScript',
              ].map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-blue-400/40 hover:text-blue-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-4">

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
              >
                Explore My Work
                <ArrowUpRight size={18} />
              </a>

              <a
                href={`${import.meta.env.BASE_URL}resume.pdf`}
                download="Roshan_Patil_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-blue-400 hover:text-blue-300"
              >
                <Download size={17} />
                Download Resume
              </a>
            </div>

            {/* Scroll indicator */}
            <a
              href="#about"
              className="mt-12 inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-blue-400"
            >
              <Code2 size={16} />
              Discover more about me
              <ArrowDown size={15} />
            </a>
          </div>

         
{/* Right: Circular profile photograph */}
<div className="order-1 flex justify-center lg:order-2 lg:justify-end">
  <div className="relative w-full max-w-[300px] sm:max-w-[350px]">

    {/* Blue-violet glow */}
    <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-blue-500/30 via-violet-500/20 to-transparent blur-2xl" />

    {/* Circular image frame */}
    <div className="relative aspect-square overflow-hidden rounded-full border-4 border-white/10 bg-slate-900 shadow-2xl shadow-blue-950/50">

      <img
       src={`${import.meta.env.BASE_URL}profile.webp`}
        alt="Professional portrait of Roshan Kishor Patil"
        className="h-full w-full rounded-full object-cover object-top"
      />

      {/* Subtle image overlay */}
      <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-[#090e19]/20 to-transparent" />
    </div>

    {/* Floating developer card */}
    <div className="absolute -bottom-3 -left-6 z-20 rounded-xl border border-white/10 bg-[#111827]/95 px-4 py-3 shadow-xl backdrop-blur-md">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/15 text-blue-400">
          <Code2 size={21} />
        </div>

        <div>
          <p className="text-sm font-semibold text-white">
            Software Developer
          </p>
          <p className="text-xs text-slate-400">
            Backend & Full-Stack
          </p>
        </div>
      </div>
    </div>

  </div>
</div>


        </div>
      </div>
    </section>
  )
}

export default Hero

import { ArrowUp, GitBranch } from 'lucide-react'

function Footer() {
  return (
    <footer className="border-t border-white/10 py-7">
      <div className="container flex flex-col items-center justify-between gap-5 sm:flex-row">
        <div>
          <a href="#home" className="font-semibold text-white">
            Roshan Patil<span className="text-blue-400">.</span>
          </a>

          <p className="mt-1 text-xs text-slate-500">
            Java Backend & Full-Stack Developer
          </p>
        </div>

        <p className="text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Roshan Kishor Patil. Built with React
          and TypeScript.
        </p>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/itsroshan09"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="text-slate-400 transition hover:text-blue-400"
          >
         <GitBranch size={19} />
          </a>

          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition hover:border-blue-400/40 hover:text-blue-400"
          >
            <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer

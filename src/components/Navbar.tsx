
import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Education', href: '#education' },
  { label: 'GitHub', href: '#github' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/[0.06] bg-[#090e19]/85 backdrop-blur-xl">
      <nav className="container flex h-[76px] items-center justify-between">

        {/* Brand */}
        <a
          href="#home"
          className="text-xl font-extrabold tracking-tight"
          onClick={() => setMenuOpen(false)}
        >
          ROSHAN<span className="text-[#568aff]">.P</span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-4 xl:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[13px] font-medium text-[#9ca9bd] transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Resume button */}
        <a
         href={`${import.meta.env.BASE_URL}resume.pdf`}
                download="Roshan_Patil_Resume.pdf"
          className="hidden items-center gap-2 rounded-lg bg-[#3978f6] px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#2865df] xl:flex"
        >
          Resume <ArrowUpRight size={15} />
        </a>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border border-white/10 p-2 text-white xl:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {/* Mobile navigation */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/[0.06] max-h-[calc(100dvh-76px)] overflow-y-auto bg-[#0c1321] px-6 py-5 xl:hidden"
        >
          <div className="container flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-[#a6b1c5] transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}

            <a
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              download
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-lg bg-[#3978f6] px-4 py-3 text-sm font-semibold text-white"
            >
              Download Resume <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar

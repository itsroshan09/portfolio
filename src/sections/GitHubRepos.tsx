
import { useEffect, useMemo, useState } from 'react'
import {
  GitBranch,
  Star,
  ExternalLink,
  Code2,
} from 'lucide-react'

interface GitHubRepo {
  id: number
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  forks_count: number
  updated_at: string
  fork: boolean
}

const teamRepository = {
  name: 'DBVerse-CLI',
  owner: 'BaranguleSHAMBHU',
  description:
    'Git-inspired database version control for PostgreSQL. Team project with row history, schema evolution, branch merging and recovery.',
  url: 'https://github.com/BaranguleSHAMBHU/DBVerse-CLI',
  language: 'Java',
}

const preferredRepos = ['devopshub', 'disastervision', 'collegepro', 'clonus', 'qrattendance', 'food-delivery-data-analysis', 'apnageet']
const descriptions: Record<string, string> = {
  devopshub: 'Incident management platform built with Spring Boot and React.',
  disastervision: 'Satellite imagery disaster assessment team project.',
  collegepro: 'College management web application built with Django.',
  clonus: 'Digital health twin prototype.',
}
const describe = (repo: GitHubRepo) => repo.description?.trim() || descriptions[repo.name.toLowerCase()] || ''
const rank = (repo: GitHubRepo) => {
  const index = preferredRepos.indexOf(repo.name.toLowerCase())
  return index < 0 ? preferredRepos.length : index
}

function GitHubRepos() {
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [showAll, setShowAll] = useState(false)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchRepos() {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(
          'https://api.github.com/users/itsroshan09/repos?sort=updated&per_page=100',
          { signal: controller.signal },
        )

        if (!response.ok) {
          throw new Error('Unable to fetch repositories from GitHub.')
        }

        const data: GitHubRepo[] = await response.json()

        setRepos(data.filter((repo) => !repo.fork).sort((a, b) => rank(a) - rank(b)))
      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchRepos()

    return () => controller.abort()
  }, [])

  const filteredRepos = useMemo(() => {
    const query = search.trim().toLowerCase()

    if (!query) return repos

    return repos.filter((repo) =>
      [
        repo.name,
        describe(repo),
        repo.language ?? '',
      ]
        .join(' ')
        .toLowerCase()
        .includes(query),
    )
  }, [repos, search])

  const expanded = showAll || Boolean(search.trim())
  const visibleRepos = expanded ? filteredRepos : filteredRepos.slice(0, 7)

  const teamRepoMatches = [
    teamRepository.name,
    teamRepository.owner,
    teamRepository.description,
    teamRepository.language,
  ].join(' ').toLowerCase().includes(search.trim().toLowerCase())

  return (
    <section id="github" className="section-padding scroll-mt-20">
      <div className="container">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
              GitHub activity
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              More than just selected projects.
            </h2>

            <p className="mt-4 leading-7 text-slate-400">
              Explore my public repositories, team projects and experiments
              directly from GitHub.
            </p>
          </div>

          <a
            href="https://github.com/itsroshan09"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-white/15 px-4 py-3 text-sm font-medium text-white transition hover:border-blue-400/50 hover:text-blue-400"
          >
            View GitHub Profile
            <ExternalLink size={16} />
          </a>
        </div>

        <div className="mb-7">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search repositories by name or language..."
            aria-label="Search GitHub repositories"
            className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400/60 sm:max-w-md"
          />
        </div>

        {teamRepoMatches && (
          <div className="mb-7">
            <h3 className="mb-3 text-sm font-semibold text-slate-300">
              Team repository
            </h3>
            <article className="rounded-2xl border border-blue-400/20 bg-blue-400/[0.04] p-5">
              <div className="mb-3 flex items-center justify-between gap-3">
                <a
                  href={teamRepository.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-white transition hover:text-blue-400"
                >
                  <GitBranch size={20} className="shrink-0 text-blue-400" />
                  {teamRepository.name}
                  <ExternalLink size={15} className="text-slate-500" />
                </a>
                <span className="flex shrink-0 items-center gap-1.5 text-xs text-slate-400">
                  <Code2 size={14} />
                  {teamRepository.language}
                </span>
              </div>
              <p className="mb-2 text-xs text-slate-500">
                {teamRepository.owner} · Team project
              </p>
              <p className="text-sm leading-6 text-slate-400">
                {teamRepository.description}
              </p>
            </article>
          </div>
        )}

        {loading && (
          <p className="py-10 text-center text-sm text-slate-400">
            Loading public repositories...
          </p>
        )}

        {!loading && error && (
          <div className="rounded-xl border border-red-400/20 bg-red-400/[0.05] p-5 text-sm text-slate-300">
            {error}{' '}
            <a
              href="https://github.com/itsroshan09?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 underline"
            >
              Browse repositories on GitHub
            </a>
          </div>
        )}

        {!loading && !error && filteredRepos.length === 0 && (
          <p className="py-10 text-center text-sm text-slate-400">
            No matching personal repositories found.
          </p>
        )}

        {!loading && !error && filteredRepos.length > 0 && (
          <>
            <p className="mb-5 text-xs text-slate-500">
              Showing {visibleRepos.length} of {filteredRepos.length} matching personal public repositories
            </p>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {visibleRepos.map((repo) => (
                <article
                  key={repo.id}
                  className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:-translate-y-1 hover:border-blue-400/30"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <GitBranch size={20} className="text-blue-400" />

                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${repo.name} repository`}
                      className="text-slate-500 transition hover:text-blue-400"
                    >
                      <ExternalLink size={17} />
                    </a>
                  </div>

                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mb-2 w-fit font-semibold text-white transition hover:text-blue-400"
                  >
                    {repo.name}
                  </a>

                  <p className="mb-5 flex-1 text-sm leading-6 text-slate-400">
                    {describe(repo) || 'Explore the repository on GitHub for source code and details.'}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 text-xs text-slate-500">
                    {repo.language && (
                      <span className="flex items-center gap-1.5">
                        <Code2 size={14} />
                        {repo.language}
                      </span>
                    )}

                    <span className="flex items-center gap-1.5">
                      <Star size={14} />
                      {repo.stargazers_count}
                    </span>

                    <span>
                      Updated{' '}
                      {new Date(repo.updated_at).toLocaleDateString('en-IN')}
                    </span>
                  </div>
                </article>
              ))}
            </div>
            {!search.trim() && filteredRepos.length > 7 && (
              <button
                type="button"
                aria-expanded={showAll}
                onClick={() => setShowAll((value) => !value)}
                className="mt-6 rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-white hover:border-blue-400/50"
              >
                {showAll ? 'Show fewer repositories' : 'View all repositories'}
              </button>
            )}
          </>
        )}
      </div>
    </section>
  )
}

export default GitHubRepos

import { useState } from 'react'
import { ArrowUpRight, Trophy, Medal, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type Achievement = {
  title: string
  organization: string
  description: string
  icon: LucideIcon
  photo?: {
    basename: string
    alt: string
  }
  featured?: boolean
}

const achievements: Achievement[] = [
  {
    title: 'Grand Finale Selection – IEEE YESIST12 2026',
    organization: 'IEEE YESIST12 · Maker Fair Track',
    description:
      'Selected as part of Team EcoTrack for the international Grand Finale among 2,000+ global submissions, as announced by MMIT IEEE Student Branch. Selected to represent MMIT, IEEE Pune Section and IEEE Region 10.',
    icon: Trophy,
    photo: {
      basename: 'yesist12',
      alt: 'Official recognition of Team EcoTrack for IEEE YESIST12 2026 Grand Finale selection',
    },
    featured: true,
  },
  {
    title: '2nd Place – CodeZila Hackathon',
    organization: 'Vishwakarma Institute of Technology, Pune',
    description:
      'Secured second place through collaborative problem-solving and project development.',
    icon: Medal,
    photo: {
      basename: 'codezilla',
      alt: 'Official recognition of the second-place finish at CodeZila Hackathon',
    },
  },
  {
    title: 'Best Team Award – CodeVerse',
    organization: 'Vishwakarma Institute of Technology, Pune',
    description:
      'Recognized with the Best Team Award at a 24-hour hackathon.',
    icon: Trophy,
    photo: {
      basename: 'codeverse',
      alt: 'Official recognition of the Best Team Award at CodeVerse Hackathon',
    },
  },
  {
    title: 'Best Performing Team – IEEEXtreme 19.0',
    organization: 'MMIT Pune',
    description:
      'Recognized as the best-performing team at the institute level.',
    icon: Users,
  },
]

// Keep the original image format when saving the official photos.
const photoFormats = ['webp', 'jpg', 'jpeg', 'png']

function AchievementCard({ achievement }: { achievement: Achievement }) {
  const { title, organization, description, icon: Icon, photo, featured } =
    achievement

  const [formatIndex, setFormatIndex] = useState(0)

  const photoUrl =
    photo && formatIndex < photoFormats.length
      ? `${import.meta.env.BASE_URL}achievements/${photo.basename}.${photoFormats[formatIndex]}`
      : undefined

  const hasPhoto = Boolean(photoUrl)

  return (
    <article
      className={[
        'group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition hover:border-blue-400/30',
        featured ? 'border-blue-400/20 bg-blue-400/[0.035]' : '',
        featured || !hasPhoto ? 'lg:col-span-2' : '',
        featured && hasPhoto
          ? 'lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-stretch'
          : 'flex flex-col',
      ].join(' ')}
    >
      {photo && photoUrl && (
        <a
          href={photoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View the original recognition photo for ${title} (opens in a new tab)`}
          className={[
            'relative block overflow-hidden border-b border-white/10 bg-[#090e19] focus-visible:outline-2 focus-visible:outline-blue-400',
            featured ? 'lg:border-b-0 lg:border-r' : '',
          ].join(' ')}
        >
          <div className="flex aspect-[4/3] items-center justify-center p-3 sm:p-5">
            <img
              key={photoUrl}
              src={photoUrl}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full rounded-lg object-contain transition duration-300 group-hover:scale-[1.015]"
              onError={() => setFormatIndex((index) => index + 1)}
            />
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3 text-xs font-medium text-slate-300 sm:px-5">
            <span>View official recognition</span>
            <ArrowUpRight size={16} className="shrink-0 text-blue-400" />
          </div>
        </a>
      )}

      <div
        className={[
          'flex flex-1 gap-4 p-6 sm:gap-5 sm:p-8',
          hasPhoto ? 'flex-col justify-center' : 'items-start',
          featured && hasPhoto ? 'lg:p-10' : '',
        ].join(' ')}
      >
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-400/10 text-amber-300">
          <Icon size={24} aria-hidden="true" />
        </div>

        <div className="min-w-0">
          <h3
            className={[
              'font-semibold leading-snug tracking-tight text-white',
              featured ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl',
            ].join(' ')}
          >
            {title}
          </h3>

          <p className="mt-3 text-sm font-medium leading-6 text-blue-400">
            {organization}
          </p>

          <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base">
            {description}
          </p>
        </div>
      </div>
    </article>
  )
}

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

        <div className="grid gap-6 lg:grid-cols-2">
          {achievements.map((achievement) => (
            <AchievementCard key={achievement.title} achievement={achievement} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Achievements

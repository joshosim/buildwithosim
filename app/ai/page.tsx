import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { CHECKED_ON, CREATORS, PRACTICE } from './content'
import { ALL_LESSONS, MODULES, readingMinutes } from './course'

export const metadata: Metadata = {
  title: 'Learn AI — a full course for beginners',
  description: 'Learn AI from zero: how it works, how to prompt, and how to use it for study, work, business and creativity.',
}

const SECTIONS = [
  { href: '#course', label: 'Full course' },
  { href: '/ai/video', label: 'AI video guide' },
  { href: '#creators', label: 'Creators to follow' },
]

function Heading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-3 text-muted">{intro}</p>
    </div>
  )
}

export default function LearnAIPage() {
  return (
    <div className="bg-bg text-fg">
      <header className="max-w-6xl mx-auto px-6 pt-16 pb-10">
        <p className="eyebrow">Learn AI with Osim</p>
        <h1 className="mt-3 max-w-3xl text-4xl sm:text-6xl font-semibold leading-[1.05] tracking-tight">
          Learn AI from zero, then put it to work.
        </h1>
        <p className="mt-5 max-w-xl text-muted">
          {ALL_LESSONS.length} lessons in {MODULES.length} parts, with pictures, examples and practice. No coding or experience needed.
        </p>
        <Link href={`/ai/${ALL_LESSONS[0].slug}`} className="btn-outline mt-6 inline-block rounded-full px-6 py-3 font-medium">
          Start lesson 1
        </Link>
      </header>

      <nav aria-label="On this page" className="sticky top-16 z-40 border-y border-line bg-bg/95 backdrop-blur">
        <ul className="max-w-6xl mx-auto flex gap-2 overflow-x-auto px-6 py-3">
          {SECTIONS.map((section) => (
            <li key={section.href} className="shrink-0">
              <Link href={section.href} className="btn-outline block rounded-full px-4 py-1.5 text-sm font-medium">
                {section.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section id="course" className="max-w-6xl mx-auto scroll-mt-32 px-6 py-16">
        <Heading eyebrow="The course" title="Read in order, or jump to what you need" intro="Each lesson explains one thing fully, shows examples, warns you about mistakes and gives you practice." />
        <div className="space-y-12">
          {MODULES.map((module, m) => (
            <div key={module.title}>
              <p className="eyebrow">Part {m + 1}</p>
              <h3 className="mt-1 text-2xl font-semibold">{module.title}</h3>
              <p className="mt-2 text-muted">{module.intro}</p>
              <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {module.lessons.map((lesson) => (
                  <li key={lesson.slug} className="flex">
                    <Link href={`/ai/${lesson.slug}`} className="card flex w-full flex-col p-5">
                      <span className="eyebrow">
                        Lesson {ALL_LESSONS.findIndex((item) => item.slug === lesson.slug) + 1} · {readingMinutes(lesson)} min
                      </span>
                      <span className="mt-2 font-semibold">{lesson.title}</span>
                      <span className="mt-2 text-sm text-muted">{lesson.summary}</span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-line bg-surface p-6">
          <h3 className="text-xl font-semibold">Your first 7 days</h3>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {PRACTICE.map((day) => (
              <li key={day} className="rounded-xl border border-line p-3 text-sm">{day}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="creators" className="max-w-6xl mx-auto scroll-mt-32 border-t border-line px-6 py-16">
        <Heading eyebrow="Part 3" title="Creators to follow" intro="What each one does, and one lesson to take from their work, explained in our own words. Pick two, not all eight." />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CREATORS.map((creator) => (
            <li key={creator.name} className="flex">
              <a href={creator.link} target="_blank" rel="noopener noreferrer" className="card flex w-full flex-col p-5">
                <span aria-hidden className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-contrast font-semibold">
                  {creator.name.split(' ').map((part) => part[0]).join('').replace(/\./g, '').slice(0, 2)}
                </span>
                <span className="mt-4 flex items-center justify-between gap-2 font-semibold">
                  {creator.name}<ArrowUpRight size={16} aria-hidden />
                </span>
                <span className="eyebrow">{creator.focus}</span>
                <span className="mt-3 text-sm text-muted">{creator.done}</span>
                <span className="mt-3 border-t border-line pt-3 text-sm"><strong>Lesson: </strong>{creator.lesson}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">Checked {CHECKED_ON}. These creators are not affiliated with BuildWithOsim.</p>
      </section>
    </div>
  )
}

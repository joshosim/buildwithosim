import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import * as Diagrams from '@/components/ai/Diagrams'
import { BEFORE_POSTING, CHECKED_ON, CREATORS, LESSONS, PRACTICE, PROMPTS, VIDEO_STEPS } from './content'

export const metadata: Metadata = {
  title: 'Learn AI — a beginner course and AI video guide',
  description:
    'Learn AI from zero with pictures and simple English, make AI videos for your business, and find creators worth following.',
}

const SECTIONS = [
  { id: 'course', label: 'Beginner course' },
  { id: 'video', label: 'AI video guide' },
  { id: 'creators', label: 'Creators to follow' },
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

function Picture({ name }: { name: keyof typeof Diagrams }) {
  const Diagram = Diagrams[name]
  return <Diagram />
}

export default function LearnAIPage() {
  return (
    <div className="bg-bg text-fg">
      <header className="max-w-6xl mx-auto px-6 pt-16 pb-10">
        <p className="eyebrow">Learn AI with Osim</p>
        <h1 className="mt-3 max-w-3xl text-4xl sm:text-6xl font-semibold leading-[1.05] tracking-tight">
          AI for beginners, in pictures and plain English.
        </h1>
        <p className="mt-5 max-w-xl text-muted">
          No coding and no experience needed. Learn the basics, make your first video, then keep learning from people who do this well.
        </p>
      </header>

      <nav aria-label="On this page" className="sticky top-16 z-40 border-y border-line bg-bg/95 backdrop-blur">
        <ul className="max-w-6xl mx-auto flex gap-2 overflow-x-auto px-6 py-3">
          {SECTIONS.map((section) => (
            <li key={section.id} className="shrink-0">
              <a href={`#${section.id}`} className="btn-outline block rounded-full px-4 py-1.5 text-sm font-medium">
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section id="course" className="max-w-6xl mx-auto scroll-mt-32 px-6 py-16">
        <Heading eyebrow="Part 1" title="Beginner course" intro="Four short lessons and a one-week practice plan. Do the “Try this” after each lesson before moving on." />
        <ol className="space-y-14">
          {LESSONS.map((lesson, i) => (
            <li key={lesson.title} className="grid items-center gap-6 md:grid-cols-2 md:gap-10">
              <div>
                <p className="eyebrow">Lesson {i + 1}</p>
                <h3 className="mt-1 text-2xl font-semibold">{lesson.title}</h3>
                {lesson.text.map((paragraph) => (
                  <p key={paragraph} className="mt-3 text-muted">{paragraph}</p>
                ))}
                <p className="mt-4 rounded-xl border-l-4 border-accent bg-surface p-4 text-sm">
                  <strong>Try this: </strong>{lesson.tryIt}
                </p>
              </div>
              <div className={i % 2 ? 'md:order-first' : ''}>
                <Picture name={lesson.picture} />
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-14 rounded-2xl border border-line bg-surface p-6">
          <h3 className="text-xl font-semibold">Your first 7 days</h3>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {PRACTICE.map((day) => (
              <li key={day} className="rounded-xl border border-line p-3 text-sm">{day}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="video" className="max-w-6xl mx-auto scroll-mt-32 border-t border-line px-6 py-16">
        <Heading eyebrow="Part 2" title="Make AI videos for business and more" intro="This guide uses Google Flow because you can start without paying. The planning steps work with any video tool." />
        <ol className="grid gap-8 md:grid-cols-2">
          {VIDEO_STEPS.map((step, i) => (
            <li key={step.title}>
              <Picture name={step.picture} />
              <h3 className="mt-4 text-xl font-semibold">{i + 1}. {step.title}</h3>
              <p className="mt-2 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 rounded-2xl border border-accent bg-surface p-6">
          <h3 className="text-xl font-semibold">What the free plan gives you</h3>
          <p className="mt-2 text-muted">Without a subscription, Google Flow gives 50 credits a day. Unused credits do not carry over.</p>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-line p-4">
              <dt className="font-semibold">Veo 3.1 Lite</dt>
              <dd className="text-sm text-muted">10 credits per 720p clip of up to 8 seconds: about 5 tries a day.</dd>
            </div>
            <div className="rounded-xl border border-line p-4">
              <dt className="font-semibold">Omni Flash 1.2</dt>
              <dd className="text-sm text-muted">3 credits per second at 720p, 1 at 360p: one 10-second 720p clip uses 30.</dd>
            </div>
          </dl>
          <p className="mt-3 text-sm text-muted">
            Checked {CHECKED_ON}. Limits and country availability change, and you must be 18 or older.{' '}
            <a className="text-accent underline" href="https://support.google.com/flow/answer/16526234" target="_blank" rel="noopener noreferrer">
              See Google’s current credit table
            </a>.
          </p>
        </div>

        <h3 className="mt-14 text-2xl font-semibold">Prompts you can copy</h3>
        <p className="mt-2 text-muted">Change the subject to match your work. Press and hold, or drag, to select the text.</p>
        <ul className="mt-5 grid gap-4 md:grid-cols-2">
          {PROMPTS.map((item) => (
            <li key={item.use} className="card p-5">
              <p className="eyebrow">{item.use}</p>
              <p className="mt-2 text-sm leading-6 select-all">{item.prompt}</p>
            </li>
          ))}
        </ul>

        <h3 className="mt-14 text-2xl font-semibold">Before you post</h3>
        <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-muted">
          {BEFORE_POSTING.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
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

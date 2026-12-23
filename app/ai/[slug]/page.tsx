import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Picture from '@/components/ai/Picture'
import { ALL_LESSONS, readingMinutes } from '../course'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return ALL_LESSONS.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const lesson = ALL_LESSONS.find((item) => item.slug === slug)
  return lesson ? { title: `${lesson.title} — Learn AI`, description: lesson.summary } : {}
}

function Bullets({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </section>
  )
}

export default async function LessonPage({ params }: Props) {
  const { slug } = await params
  const index = ALL_LESSONS.findIndex((item) => item.slug === slug)
  if (index < 0) notFound()
  const lesson = ALL_LESSONS[index]
  const previous = ALL_LESSONS[index - 1]
  const next = ALL_LESSONS[index + 1]

  return (
    <article className="max-w-3xl mx-auto px-6 py-12 text-fg">
      <Link href="/ai" className="text-sm text-accent">← All lessons</Link>
      <p className="eyebrow mt-8">
        {lesson.module} · Lesson {index + 1} of {ALL_LESSONS.length} · about {readingMinutes(lesson)} min
      </p>
      <h1 className="mt-2 text-3xl sm:text-5xl font-semibold leading-tight tracking-tight">{lesson.title}</h1>
      <p className="mt-4 text-lg text-muted">{lesson.summary}</p>
      <div className="mt-8"><Picture data={lesson.picture} /></div>

      {lesson.sections.map((section) => (
        <section key={section.heading} className="mt-10">
          <h2 className="text-2xl font-semibold">{section.heading}</h2>
          {section.text.map((paragraph) => <p key={paragraph} className="mt-4 text-muted leading-8">{paragraph}</p>)}
          {section.list && (
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
              {section.list.map((item) => <li key={item}>{item}</li>)}
            </ul>
          )}
        </section>
      ))}

      {lesson.prompts && (
        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Prompts to copy</h2>
          {lesson.prompts.map((prompt) => (
            <div key={prompt.label} className="card mt-4 p-5">
              <p className="eyebrow">{prompt.label}</p>
              <p className="mt-2 whitespace-pre-line text-sm leading-6 select-all">{prompt.text}</p>
            </div>
          ))}
        </section>
      )}

      <Bullets title="Common mistakes" items={lesson.mistakes} />
      <Bullets title="Your practice" items={lesson.practice} />

      <section className="mt-10 rounded-2xl border border-accent bg-surface p-6">
        <h2 className="text-xl font-semibold">Remember</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {lesson.remember.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      <nav aria-label="Lessons" className="mt-10 grid gap-3 sm:grid-cols-2">
        {previous ? (
          <Link href={`/ai/${previous.slug}`} className="card p-4">
            <span className="eyebrow">Previous</span>
            <span className="block">{previous.title}</span>
          </Link>
        ) : <span />}
        <Link href={next ? `/ai/${next.slug}` : '/ai/video'} className="card p-4 sm:text-right">
          <span className="eyebrow">Next</span>
          <span className="block">{next ? next.title : 'The AI video guide'}</span>
        </Link>
      </nav>
    </article>
  )
}

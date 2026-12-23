import type { Metadata } from 'next'
import Link from 'next/link'
import * as Diagrams from '@/components/ai/Diagrams'
import { BEFORE_POSTING, CHECKED_ON, PROMPTS, VIDEO_STEPS } from '../content'
import { MORE } from './more'

export const metadata: Metadata = {
  title: 'How to make AI videos — Learn AI',
  description: 'Plan, generate and edit AI videos for business, teaching and storytelling.',
}

function Heading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-3 text-muted">{intro}</p>
    </div>
  )
}

function Picture({ name }: { name: keyof typeof Diagrams }) {
  const Diagram = Diagrams[name]
  return <Diagram />
}

export default function VideoGuidePage() {
  return (
    <div className="bg-bg text-fg">
      <div className="max-w-6xl mx-auto px-6 pt-10">
        <Link href="/ai" className="text-sm text-accent">← All lessons</Link>
      </div>
      <section className="max-w-6xl mx-auto px-6 py-16">
        <Heading eyebrow="Practical guide" title="Make AI videos for business and more" intro="This guide uses Google Flow because you can start without paying. The planning steps work with any video tool." />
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

        {MORE.map((part) => (
          <div key={part.title} className="mt-14 max-w-3xl">
            <h3 className="text-2xl font-semibold">{part.title}</h3>
            <p className="mt-3 text-muted">{part.intro}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
              {part.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}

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

    </div>
  )
}

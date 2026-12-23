import { ArrowDown } from 'lucide-react'
import type { Picture as PictureData } from '@/app/ai/course/types'
import * as Diagrams from './Diagrams'

/** Lesson pictures. HTML rather than images, so the words stay readable on a phone. */
export default function Picture({ data }: { data: PictureData }) {
  if (data.kind === 'diagram') {
    const Diagram = Diagrams[data.name]
    return <Diagram />
  }
  return (
    <figure className="rounded-2xl border border-line bg-surface p-4 sm:p-6">
      {data.kind === 'flow' && (
        <ol className="flex flex-col items-center gap-2">
          {data.steps.map((step, i) => (
            <li key={step} className="flex w-full max-w-sm flex-col items-center gap-2">
              {i > 0 && <ArrowDown size={18} aria-hidden className="text-accent" />}
              <span className="w-full rounded-xl border border-accent bg-bg px-4 py-3 text-center text-sm font-medium">
                {i + 1}. {step}
              </span>
            </li>
          ))}
        </ol>
      )}
      {data.kind === 'compare' && (
        <div className="grid grid-cols-2 gap-3">
          {[data.left, data.right].map(([title, ...items], side) => (
            <div key={title} className={`rounded-xl border bg-bg p-3 sm:p-4 ${side ? 'border-accent' : 'border-line'}`}>
              <p className="font-semibold text-sm">{title}</p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {items.map((item) => <li key={item} className="border-t border-line pt-2">{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}
      {data.kind === 'grid' && (
        <ul className="grid grid-cols-2 gap-3">
          {data.items.map(([title, text]) => (
            <li key={title} className="rounded-xl border border-line bg-bg p-3">
              <span className="block font-semibold text-accent text-sm">{title}</span>
              <span className="block text-sm text-muted">{text}</span>
            </li>
          ))}
        </ul>
      )}
      <figcaption className="mt-3 text-sm text-muted">{data.caption}</figcaption>
    </figure>
  )
}

import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import FreebieGate from '@/components/freebies/FreebieGate'
import { getMeta } from '@/lib/freebies/content'
import { availableProfiles, profiles, srcMap } from '@/lib/freebies/config'
import '../free.css'

type Props = {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ src?: string }>
}

export async function generateMetadata({ params }: Pick<Props, 'params'>): Promise<Metadata> {
  const { slug } = await params
  const m = getMeta(slug)
  return m ? { title: `${m.title} | Free`, description: m.tagline } : {}
}

export default async function FreebiePage({ params, searchParams }: Props) {
  const { slug } = await params
  const { src } = await searchParams
  const found = getMeta(slug)
  if (!found) notFound()

  // Only offer platforms the kit accepts AND that have a profile URL configured.
  const enabled = availableProfiles()
  const meta = { ...found, platforms: found.platforms.filter((p) => enabled.includes(p)) }

  const fromSrc = src ? srcMap[src.toLowerCase()] : undefined
  const initial = fromSrc && meta.platforms.includes(fromSrc) ? fromSrc : meta.platforms.length === 1 ? meta.platforms[0] : null

  return (
    <div className="fz">
      <div className="fz-wrap">
        <header className="fz-head">
          <span className="fz-badge">{meta.badge}</span>
          <h1>{meta.title}</h1>
          <p className="fz-lead">{meta.description}</p>
          {meta.note && <p className="fz-note">{meta.note}</p>}
        </header>
        <FreebieGate meta={meta} profiles={profiles} initialPlatform={initial} />
      </div>
    </div>
  )
}

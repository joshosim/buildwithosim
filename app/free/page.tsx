import Link from 'next/link'
import { listMeta } from '@/lib/freebies/content'
import './free.css'

export const metadata = {
  title: 'Free kits',
  description: 'Free, practical kits you can use today.',
}

export default async function FreeIndex({ searchParams }: { searchParams: Promise<{ src?: string }> }) {
  const { src } = await searchParams
  const items = listMeta()
  const q = src ? `?src=${encodeURIComponent(src)}` : ''
  return (
    <div className="fz">
      <div className="fz-wrap">
        <header className="fz-head">
          <span className="fz-badge">FREE</span>
          <h1>Free kits</h1>
          <p className="fz-lead">Practical, ready-to-use kits. Follow me to unlock them.</p>
        </header>
        <div className="fz-grid">
          {items.map((m) => (
            <Link key={m.slug} href={`/free/${m.slug}${q}`} className="fz-card fz-tile">
              <span className="fz-badge">{m.badge}</span>
              <h3>{m.title}</h3>
              <p className="fz-p">{m.tagline}</p>
              <span className="fz-link">Get it free →</span>
            </Link>
          ))}
          {items.length === 0 && <p className="fz-p">New kits coming soon.</p>}
        </div>
      </div>
    </div>
  )
}

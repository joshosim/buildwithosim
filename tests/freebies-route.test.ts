import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { sign, verify } from '@/lib/freebies/token'
import { GET, POST } from '@/app/api/free/[slug]/route'

const SLUG = 'whatsapp-follow-up-kit'
const ctx = (slug = SLUG) => ({ params: Promise.resolve({ slug }) })

const post = (body: unknown, slug?: string) =>
  POST(
    new Request(`http://localhost/api/free/${SLUG}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    }),
    ctx(slug)
  )

beforeEach(() => {
  vi.stubEnv('FREEBIE_SECRET', 'test-secret')
  vi.spyOn(console, 'log').mockImplementation(() => {})
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllEnvs()
})

describe('token', () => {
  it('round-trips and rejects tampering', () => {
    const t = sign({ a: 1 })
    expect(verify(t)).toEqual({ a: 1 })
    expect(verify(t.slice(0, -2) + 'xx')).toBeNull()
    expect(verify('abc.def')).toBeNull()
    expect(verify(undefined)).toBeNull()
  })

  it('refuses to run in production without a secret', () => {
    vi.stubEnv('FREEBIE_SECRET', '')
    vi.stubEnv('NODE_ENV', 'production')
    expect(() => sign({ a: 1 })).toThrow('FREEBIE_SECRET')
  })
})

describe('free kit gate', () => {
  it('returns 404 for unknown and unpublished kits', async () => {
    expect((await post({ action: 'start', platform: 'instagram' }, 'nope')).status).toBe(404)
    expect((await post({ action: 'start', platform: 'instagram' }, 'change-me')).status).toBe(404)
  })

  it('does not serve content without an unlock token', async () => {
    const res = await GET(new Request(`http://localhost/api/free/${SLUG}`), ctx())
    expect(res.status).toBe(401)
  })

  it('rejects a platform the kit does not accept', async () => {
    expect((await post({ action: 'start', platform: 'myspace' })).status).toBe(400)
  })

  it('rejects an early unlock, then allows it after the wait', async () => {
    const start = await (await post({ action: 'start', platform: 'instagram' })).json()
    expect(start.wait).toBeGreaterThan(0)

    const early = await post({ action: 'unlock', token: start.token })
    expect(early.status).toBe(425)

    vi.advanceTimersByTime((start.wait + 1) * 1000)
    const ok = await post({ action: 'unlock', token: start.token })
    expect(ok.status).toBe(200)
    const body = await ok.json()
    expect(body.blocks.length).toBeGreaterThan(0)
    expect(verify(body.unlock)).toMatchObject({ k: 'unlock', slug: SLUG })

    // Returning visitor with the saved token gets the content back.
    const again = await GET(new Request(`http://localhost/api/free/${SLUG}?u=${encodeURIComponent(body.unlock)}`), ctx())
    expect(again.status).toBe(200)
  })

  it('rejects forged tokens and tokens from another kit', async () => {
    expect((await post({ action: 'unlock', token: 'abc.def' })).status).toBe(400)
    const other = sign({ k: 'start', slug: 'other-kit', platform: 'instagram', t: 0 })
    expect((await post({ action: 'unlock', token: other })).status).toBe(400)
  })

  it('expires an old start token', async () => {
    const start = await (await post({ action: 'start', platform: 'facebook' })).json()
    vi.advanceTimersByTime(3601 * 1000)
    expect((await post({ action: 'unlock', token: start.token })).status).toBe(400)
  })

  it('expires an old unlock token', async () => {
    const t = sign({ k: 'unlock', slug: SLUG, exp: Date.now() - 1 })
    const res = await GET(new Request(`http://localhost/api/free/${SLUG}?u=${encodeURIComponent(t)}`), ctx())
    expect(res.status).toBe(401)
  })

  it('validates the email only for unlocked visitors', async () => {
    const locked = await post({ action: 'email', email: 'a@b.com', unlock: 'x.y' })
    expect(locked.status).toBe(401)
    const unlock = sign({ k: 'unlock', slug: SLUG, exp: Date.now() + 1000 })
    expect((await post({ action: 'email', email: 'not-an-email', unlock })).status).toBe(400)
    expect((await post({ action: 'email', email: 'A@B.com', unlock })).status).toBe(200)
  })
})

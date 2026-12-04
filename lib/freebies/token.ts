import { createHmac, timingSafeEqual } from 'crypto'

function secret(): string {
  const s = process.env.FREEBIE_SECRET
  if (s) return s
  // A known fallback secret in production would let anyone forge an unlock token.
  if (process.env.NODE_ENV === 'production') {
    throw new Error('FREEBIE_SECRET is not set')
  }
  return 'dev-only-secret'
}

export function sign(payload: Record<string, unknown>): string {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url')
  const sig = createHmac('sha256', secret()).update(body).digest('base64url')
  return `${body}.${sig}`
}

export function verify<T = Record<string, unknown>>(token: unknown): T | null {
  if (typeof token !== 'string') return null
  const [body, sig] = token.split('.')
  if (!body || !sig) return null
  const expected = createHmac('sha256', secret()).update(body).digest('base64url')
  const a = Buffer.from(sig)
  const b = Buffer.from(expected)
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null
  try {
    return JSON.parse(Buffer.from(body, 'base64url').toString()) as T
  } catch {
    return null
  }
}

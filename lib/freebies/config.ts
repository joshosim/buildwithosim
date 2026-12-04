import type { Platform } from './types'

/**
 * Profiles the "Follow" button opens. A platform with an empty `url` is hidden
 * everywhere, so add the URL here to switch it on.
 */
export const profiles: Record<Platform, { label: string; url: string; handle: string }> = {
  instagram: { label: 'Instagram', url: 'https://www.instagram.com/ukaosim/', handle: '@ukaosim' },
  facebook: { label: 'Facebook', url: 'https://www.facebook.com/uka.osim.56', handle: 'Uka Osim' },
  // TODO: add your TikTok profile URL (and handle) to enable TikTok.
  tiktok: { label: 'TikTok', url: '', handle: '' },
}

/** Short codes used in shared links: /free/some-kit?src=ig */
export const srcMap: Record<string, Platform> = {
  ig: 'instagram',
  tt: 'tiktok',
  fb: 'facebook',
}

export function availableProfiles() {
  return (Object.keys(profiles) as Platform[]).filter((p) => profiles[p].url)
}

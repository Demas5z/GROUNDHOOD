import { prisma } from './prisma'

// Data aset web (gambar/video) dari tabel asset_web
export type WebAsset = {
  key: string
  name: string
  type: string
  url: string
  mimeType: string | null
  alt: string | null
}

// dipakai jika data aset belum ada di database
const FALLBACKS: Record<string, WebAsset> = {
  'hero-bg': {
    key: 'hero-bg',
    name: 'Background beranda',
    type: 'video',
    url: '/hero-bg.mp4',
    mimeType: 'video/mp4',
    alt: null,
  },
  'login-bg': {
    key: 'login-bg',
    name: 'Background halaman login',
    type: 'video',
    url: '/Login_BG.mp4',
    mimeType: 'video/mp4',
    alt: null,
  },
}

export async function getAsset(key: string): Promise<WebAsset> {
  try {
    const row = await prisma.assetWeb.findFirst({
      where: { key, isActive: true },
    })
    if (row) {
      return {
        key: row.key,
        name: row.name,
        type: row.type,
        url: row.url,
        mimeType: row.mimeType,
        alt: row.alt,
      }
    }
  } catch {
    // pakai fallback
  }
  return FALLBACKS[key] ?? { key, name: key, type: 'image', url: '', mimeType: null, alt: null }
}

'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

// Refresh data halaman saat ada perubahan dari server (SSE) atau saat tab kembali aktif.
// Hanya dipasang untuk user yang sudah login.
export default function RealtimeRefresh() {
  const router = useRouter()

  useEffect(() => {
    let source: EventSource | null = null

    try {
      source = new EventSource('/api/realtime')
      source.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data)
          if (data?.type === 'refresh') router.refresh()
        } catch {
          // abaikan data yang tidak valid
        }
      }
      source.onerror = () => {}
    } catch {
      // browser tidak mendukung EventSource
    }

    const refresh = () => router.refresh()
    const onVisibility = () => {
      if (document.visibilityState === 'visible') router.refresh()
    }

    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      source?.close()
      window.removeEventListener('focus', refresh)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [router])

  return null
}

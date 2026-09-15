'use client'

import { SessionProvider } from 'next-auth/react'

export default function Providers({ children }: { children: React.ReactNode }) {
  // cek ulang sesi saat tab kembali aktif
  return <SessionProvider refetchOnWindowFocus>{children}</SessionProvider>
}

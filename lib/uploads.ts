import { unlink } from 'fs/promises'
import path from 'path'

// Hapus file hasil upload di public/uploads (misal bukti pembayaran yang ditolak)
export async function deleteUploadedFile(publicPath?: string | null) {
  if (!publicPath) return
  if (!publicPath.startsWith('/uploads/')) return
  if (publicPath.includes('..')) return

  const filePath = path.join(process.cwd(), 'public', publicPath)
  try {
    await unlink(filePath)
  } catch {
    // file sudah tidak ada
  }
}

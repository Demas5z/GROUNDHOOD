'use server'

import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export type ActionResult = { error?: string; success?: string }

async function requireAdmin() {
  const session = await auth()
  if (!session?.user || session.user.role !== 'admin') {
    return null
  }
  return session
}

export async function deleteUserAction(id: string): Promise<ActionResult> {
  const session = await requireAdmin()
  if (!session) return { error: 'Akses ditolak' }

  // admin tidak boleh menghapus akunnya sendiri
  if (session.user.id === id) {
    return { error: 'Kamu tidak dapat menghapus akunmu sendiri.' }
  }

  const user = await prisma.user.findUnique({ where: { id } })
  if (!user) return { error: 'User tidak ditemukan.' }
  if (user.deletedAt) return { error: 'User sudah dihapus.' }

  // soft delete: data tidak dihapus agar riwayat pesanan tetap ada,
  // tapi akun tidak tampil lagi dan tidak bisa login
  await prisma.user.update({
    where: { id },
    data: { deletedAt: new Date() },
  })

  revalidatePath('/admin/users')
  return { success: 'User dihapus.' }
}

'use server'

import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'
import bcrypt from 'bcryptjs'
import { revalidatePath } from 'next/cache'

export type ActionResult = { error?: string; success?: string }

const profileSchema = z.object({
  name: z.string().min(2, 'Nama minimal 2 karakter'),
  phone: z.string().optional(),
  address: z.string().optional(),
})

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Kata sandi lama wajib diisi'),
    newPassword: z
      .string()
      .min(8, 'Kata sandi minimal 8 karakter')
      .regex(/[A-Z]/, 'Kata sandi harus mengandung huruf besar')
      .regex(/[0-9]/, 'Kata sandi harus mengandung angka'),
    confirmPassword: z.string(),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: 'Konfirmasi kata sandi tidak sama',
    path: ['confirmPassword'],
  })

export async function updateProfileAction(data: {
  name: string
  phone?: string
  address?: string
}): Promise<ActionResult> {
  const session = await auth()
  if (!session?.user?.id) return { error: 'Silakan login terlebih dahulu' }

  const parsed = profileSchema.safeParse(data)
  if (!parsed.success) return { error: parsed.error.errors[0].message }

  await prisma.user.update({
    where: { id: session.user.id },
    data: {
      name: parsed.data.name,
      phone: parsed.data.phone || null,
      address: parsed.data.address || null,
    },
  })

  revalidatePath('/account')
  revalidatePath('/account/profile')
  return { success: 'Profil berhasil diperbarui' }
}

export async function changePasswordAction(data: {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}): Promise<ActionResult> {
  const session = await auth()
  if (!session?.user?.id) return { error: 'Silakan login terlebih dahulu' }

  const parsed = passwordSchema.safeParse(data)
  if (!parsed.success) return { error: parsed.error.errors[0].message }

  const user = await prisma.user.findUnique({ where: { id: session.user.id } })
  if (!user) return { error: 'User tidak ditemukan' }

  const valid = await bcrypt.compare(parsed.data.currentPassword, user.password)
  if (!valid) return { error: 'Kata sandi lama salah' }

  const hashed = await bcrypt.hash(parsed.data.newPassword, 12)

  await prisma.user.update({
    where: { id: session.user.id },
    data: { password: hashed },
  })

  return { success: 'Kata sandi berhasil diubah' }
}

export async function deleteAccountAction(): Promise<ActionResult> {
  const session = await auth()
  if (!session?.user?.id) return { error: 'Silakan login terlebih dahulu' }

  await prisma.user.delete({ where: { id: session.user.id } })
  return { success: 'Akun berhasil dihapus' }
}

'use server'

import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { deleteUploadedFile } from '@/lib/uploads'
import { publish, userTopic, ADMIN_TOPIC } from '@/lib/realtime'

export type ActionResult = { error?: string; success?: string }

const uploadSchema = z.object({
  orderId: z.string().min(1),
  proofImage: z
    .string()
    .min(1, 'Bukti pembayaran wajib diunggah')
    .refine(
      (v) => v.startsWith('/') || /^https?:\/\//i.test(v),
      'Bukti pembayaran tidak valid'
    ),
  notes: z.string().max(500, 'Catatan terlalu panjang').optional(),
})

export async function uploadPaymentProofAction(data: {
  orderId: string
  proofImage: string
  notes?: string
}): Promise<ActionResult> {
  const session = await auth()
  if (!session?.user?.id) return { error: 'Sesi berakhir, silakan login ulang.' }

  const parsed = uploadSchema.safeParse(data)
  if (!parsed.success) return { error: parsed.error.errors[0].message }

  const order = await prisma.order.findUnique({
    where: { id: parsed.data.orderId },
    include: { payment: true },
  })
  if (!order) return { error: 'Pesanan tidak ditemukan.' }
  if (order.userId !== session.user.id) return { error: 'Akses ditolak.' }
  if (order.status === 'dibatalkan') {
    return { error: 'Pesanan ini sudah dibatalkan.' }
  }

  // simpan path bukti lama, nanti dihapus kalau diganti
  const previousProof = order.payment?.proofImage ?? null

  try {
    await prisma.$transaction(async (tx) => {
      if (order.payment) {
        await tx.payment.update({
          where: { id: order.payment.id },
          data: {
            proofImage: parsed.data.proofImage,
            notes: parsed.data.notes ?? null,
            status: 'pending',
          },
        })
      } else {
        await tx.payment.create({
          data: {
            orderId: order.id,
            method: 'transfer',
            proofImage: parsed.data.proofImage,
            notes: parsed.data.notes ?? null,
            status: 'pending',
          },
        })
      }

      // status pesanan hanya berubah jika masih menunggu pembayaran
      if (order.status === 'menunggu_pembayaran') {
        await tx.order.update({
          where: { id: order.id },
          data: { status: 'menunggu_konfirmasi' },
        })
      }
    })

    if (previousProof && previousProof !== parsed.data.proofImage) {
      await deleteUploadedFile(previousProof)
    }

    revalidatePath(`/account/orders/${order.id}`)
    revalidatePath('/account/orders')
    revalidatePath('/admin/payments')
    revalidatePath('/admin/orders')

    publish([userTopic(order.userId), ADMIN_TOPIC])
    return { success: 'Bukti pembayaran terkirim. Menunggu konfirmasi admin.' }
  } catch (error) {
    console.error('Gagal menyimpan bukti pembayaran:', error)
    return { error: 'Gagal mengirim bukti. Silakan coba lagi.' }
  }
}

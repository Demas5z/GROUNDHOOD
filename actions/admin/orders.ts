'use server'

import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { ORDER_STATUSES, type OrderStatus } from '@/lib/order-status'
import { publish, userTopic, ADMIN_TOPIC } from '@/lib/realtime'

export type ActionResult = { error?: string; success?: string }

async function requireAdmin() {
  const session = await auth()
  if (!session?.user || session.user.role !== 'admin') return null
  return session
}

export async function updateOrderStatusAction(
  id: string,
  status: OrderStatus,
): Promise<ActionResult> {
  if (!(await requireAdmin())) return { error: 'Forbidden' }
  if (!ORDER_STATUSES.includes(status)) return { error: 'Status tidak valid.' }

  const existing = await prisma.order.findUnique({
    where: { id },
    select: {
      userId: true,
      status: true,
      items: { select: { productId: true, quantity: true } },
    },
  })
  if (!existing) return { error: 'Pesanan tidak ditemukan.' }
  if (existing.status === status) return { success: 'Status pesanan diupdate.' }

  const wasCancelled = existing.status === 'dibatalkan'
  const willCancel = status === 'dibatalkan'

  // Reinstating a cancelled order consumes stock again, so check availability
  // first — a unique thrift item may have been sold while it sat cancelled.
  if (wasCancelled) {
    const products = await prisma.product.findMany({
      where: { id: { in: existing.items.map((i) => i.productId) } },
      select: { id: true, name: true, stock: true },
    })
    for (const item of existing.items) {
      const product = products.find((p) => p.id === item.productId)
      if (product && product.stock < item.quantity) {
        return {
          error: `Stok "${product.name}" tidak cukup (tersedia ${product.stock}) untuk mengaktifkan kembali pesanan ini.`,
        }
      }
    }
  }

  await prisma.$transaction(async (tx) => {
    await tx.order.update({ where: { id }, data: { status } })

    // Stock is decremented once at checkout, so it only moves again when an
    // order enters or leaves the cancelled state.
    for (const item of existing.items) {
      if (willCancel) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { increment: item.quantity } },
        })
      } else if (wasCancelled) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        })
      }
    }
  })

  revalidatePath('/admin/orders')
  revalidatePath(`/admin/orders/${id}`)
  // Stock changed, so the catalogue needs to reflect it too.
  if (willCancel || wasCancelled) revalidatePath('/shop')

  // Push a realtime signal so the customer's open order page refreshes itself.
  publish([userTopic(existing.userId), ADMIN_TOPIC])
  return { success: 'Status pesanan diupdate.' }
}

import { EventEmitter } from 'events'

// Event bus sederhana untuk refresh halaman secara realtime (dipakai app/api/realtime).
// Topik: "user:<id>" untuk customer tertentu, "admin" untuk halaman admin.

export type RealtimeMessage = {
  topic: string
  at: number
}

// simpan di globalThis supaya tidak dibuat ulang saat hot reload
const globalForBus = globalThis as unknown as { __realtimeBus?: EventEmitter }

const bus = globalForBus.__realtimeBus ?? new EventEmitter()
bus.setMaxListeners(0)
if (!globalForBus.__realtimeBus) globalForBus.__realtimeBus = bus

const EVENT = 'msg'

export function publish(topics: string | string[]): void {
  const list = Array.isArray(topics) ? topics : [topics]
  const at = Date.now()
  for (const topic of list) {
    bus.emit(EVENT, { topic, at } satisfies RealtimeMessage)
  }
}

export function subscribe(listener: (msg: RealtimeMessage) => void): () => void {
  bus.on(EVENT, listener)
  return () => {
    bus.off(EVENT, listener)
  }
}

export function userTopic(userId: string): string {
  return `user:${userId}`
}

export const ADMIN_TOPIC = 'admin'

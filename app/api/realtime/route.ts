import { auth } from '@/auth'
import { subscribe, userTopic, ADMIN_TOPIC } from '@/lib/realtime'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

// Endpoint SSE: kirim event "refresh" ke browser jika ada perubahan data
// yang berkaitan dengan user yang sedang login (atau admin).
export async function GET(req: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return new Response('Unauthorized', { status: 401 })
  }

  const myTopics = new Set<string>([userTopic(session.user.id)])
  if (session.user.role === 'admin') myTopics.add(ADMIN_TOPIC)

  const encoder = new TextEncoder()

  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      let closed = false
      const safeEnqueue = (chunk: string) => {
        if (closed) return
        try {
          controller.enqueue(encoder.encode(chunk))
        } catch {
          closed = true
        }
      }

      const send = (data: unknown) => safeEnqueue(`data: ${JSON.stringify(data)}\n\n`)

      send({ type: 'connected' })

      const unsubscribe = subscribe((msg) => {
        if (myTopics.has(msg.topic)) {
          send({ type: 'refresh', topic: msg.topic, at: msg.at })
        }
      })

      // ping supaya koneksi tidak terputus
      const keepAlive = setInterval(() => safeEnqueue(`: ping\n\n`), 25_000)

      const cleanup = () => {
        if (closed) return
        closed = true
        clearInterval(keepAlive)
        unsubscribe()
        try {
          controller.close()
        } catch {
          // koneksi sudah tertutup
        }
      }

      req.signal.addEventListener('abort', cleanup)
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    },
  })
}

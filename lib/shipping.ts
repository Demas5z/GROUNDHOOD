// Perhitungan ongkir berdasarkan jarak toko ke alamat tujuan (rumus haversine).
// Tarif per km makin kecil untuk jarak yang makin jauh.
// Contoh: Bandung ~Rp 20.000, Surabaya ~Rp 36.000, Medan ~Rp 50.000
// Gratis ongkir jika subtotal >= FREE_SHIPPING_THRESHOLD.
import { STORE_CONFIG } from '@/lib/store-config'
import { resolveCoordinate } from '@/lib/regions'

export const FREE_SHIPPING_THRESHOLD = 300_000

// tarif dasar untuk 25 km pertama
export const BASE_FARE = 10_000
const BASE_DISTANCE_KM = 25

// tarif per km sesuai rentang jarak
const RATE_BRACKETS: { upToKm: number; ratePerKm: number }[] = [
  { upToKm: 150, ratePerKm: 100 },
  { upToKm: 700, ratePerKm: 25 },
  { upToKm: 1500, ratePerKm: 18 },
  { upToKm: Infinity, ratePerKm: 12 },
]

function toRad(deg: number) {
  return (deg * Math.PI) / 180
}

// jarak dua koordinat dalam km
export function haversineKm(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number },
): number {
  const R = 6371 // jari-jari bumi (km)
  const dLat = toRad(b.lat - a.lat)
  const dLng = toRad(b.lng - a.lng)
  const lat1 = toRad(a.lat)
  const lat2 = toRad(b.lat)
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.sin(dLng / 2) ** 2 * Math.cos(lat1) * Math.cos(lat2)
  return 2 * R * Math.asin(Math.sqrt(h))
}

export function distanceCost(distanceKm: number): number {
  let remaining = Math.max(0, distanceKm - BASE_DISTANCE_KM)
  let prevCap = BASE_DISTANCE_KM
  let cost = BASE_FARE
  for (const { upToKm, ratePerKm } of RATE_BRACKETS) {
    if (remaining <= 0) break
    const span = Math.min(remaining, upToKm - prevCap)
    cost += span * ratePerKm
    remaining -= span
    prevCap = upToKm
  }
  // dibulatkan ke atas per Rp 500
  return Math.ceil(cost / 500) * 500
}

// estimasi lama pengiriman
function estimateEtd(distanceKm: number): string {
  if (distanceKm <= 60) return '1–2 hari'
  if (distanceKm <= 300) return '2–3 hari'
  if (distanceKm <= 800) return '3–5 hari'
  if (distanceKm <= 1600) return '4–7 hari'
  return '5–10 hari'
}

export type ShippingQuote = {
  cost: number
  free: boolean
  distanceKm: number
  etd: string
}

// hitung ongkir, null jika provinsi tidak valid
export function quoteShipping(params: {
  provinceId: string
  cityName?: string
  subtotal: number
}): ShippingQuote | null {
  const dest = resolveCoordinate(params.provinceId, params.cityName)
  if (!dest) return null

  const distanceKm = haversineKm(STORE_CONFIG.origin, dest)
  const roundedKm = Math.round(distanceKm)
  const etd = estimateEtd(distanceKm)

  if (params.subtotal >= FREE_SHIPPING_THRESHOLD) {
    return { cost: 0, free: true, distanceKm: roundedKm, etd }
  }
  return { cost: distanceCost(distanceKm), free: false, distanceKm: roundedKm, etd }
}

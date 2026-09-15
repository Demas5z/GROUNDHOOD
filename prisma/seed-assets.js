/* eslint-disable @typescript-eslint/no-require-imports */
// Seed data tabel asset_web (video background dan gambar QRIS)
const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

const assets = [
  {
    key: 'hero-bg',
    name: 'Background beranda',
    type: 'video',
    url: '/hero-bg.mp4',
    mimeType: 'video/mp4',
    alt: 'Video background beranda GROUNDHOOD',
    fileSize: 18593193,
    isActive: true,
  },
  {
    key: 'login-bg',
    name: 'Background halaman login',
    type: 'video',
    url: '/Login_BG.mp4',
    mimeType: 'video/mp4',
    alt: 'Video background login GROUNDHOOD',
    fileSize: 19532597,
    isActive: true,
  },
  {
    key: 'qris',
    name: 'Kode QRIS pembayaran',
    type: 'image',
    url: '/QRIS.jpeg',
    mimeType: 'image/jpeg',
    alt: 'QR code QRIS pembayaran',
    fileSize: 87983,
    isActive: true,
  },
]

async function main() {
  console.log('Mengisi tabel asset_web...\n')
  for (const asset of assets) {
    const row = await prisma.assetWeb.upsert({
      where: { key: asset.key },
      update: asset,
      create: asset,
    })
    console.log(`  ${row.key} -> ${row.url}`)
  }
  console.log('\nSelesai.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

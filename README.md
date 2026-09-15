# GROUNDHOOD

Aplikasi e-commerce thrift store berbasis web yang dibuat sebagai proyek Tugas Akhir (Skripsi) Informatika.

## Teknologi

- Next.js 15 (App Router, Server Actions) + React 19
- TypeScript
- Prisma ORM + MySQL
- NextAuth v5 (login email & kata sandi)
- Tailwind CSS
- Nodemailer (email verifikasi dan reset password)

## Menjalankan Project

1. Install dependency

   ```bash
   npm install
   ```

2. Buat file `.env` lalu isi variabel berikut

   ```
   DATABASE_URL="mysql://root:@localhost:3306/groundhood"
   AUTH_SECRET=
   APP_URL="http://localhost:3000"
   SMTP_USER=
   SMTP_PASS=
   MAIL_FROM=
   ```

3. Buat tabel database dan isi data awal

   ```bash
   npx prisma db push
   node prisma/seed.js
   ```

4. Jalankan aplikasi

   ```bash
   npm run dev
   ```

   Buka http://localhost:3000

## Struktur Folder

| Folder        | Isi                                                   |
|---------------|-------------------------------------------------------|
| `app/`        | Halaman aplikasi (customer, admin, auth) dan API route |
| `actions/`    | Server action (logika proses data)                    |
| `components/` | Komponen tampilan yang dipakai ulang                  |
| `lib/`        | Fungsi bantu (prisma, email, ongkir, pengaturan)      |
| `prisma/`     | Skema database dan script seed                        |
| `public/`     | Gambar, video, dan file unggahan                      |

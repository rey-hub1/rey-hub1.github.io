# Portofolio Reyno Nawfal Ghaisan

Situs portofolio pribadi untuk menampilkan karya, pengalaman, dan informasi kontak. [Buka portofolio](https://rey-hub1.github.io/).

Halaman utama menampilkan proyek dan detailnya. Dashboard admin mengelola proyek, pengalaman, dan tautan CV lewat Supabase. Formulir kontak menggunakan EmailJS.

## Menjalankan

Gunakan Node.js 20 atau lebih baru.

```sh
npm ci
cp .env.example .env
npm run dev
```

Isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_PUBLISHABLE_KEY` dengan konfigurasi publik dari proyek Supabase yang ingin dipakai. Siapkan skema dari [migrasi Supabase](supabase/migrations) dan akun Supabase Auth untuk membuka `/admin`. Tambahkan pengaturan EmailJS di `.env` jika ingin menguji formulir kontak.

## Struktur

- [Halaman utama](src/Pages/Home.jsx) menyusun bagian intro, pengalaman, proyek, dan kontak.
- [Komponen proyek](src/Components/Projects) memuat kartu dan dialog detail.
- [Halaman admin](src/Pages/Admin) menangani login dan pengelolaan konten.

Jalankan `npm run build` untuk membuat build produksi di `dist/`. GitHub Actions menangani deployment dari cabang `V2`.

## Lisensi

Kode asli portofolio tersedia dengan [lisensi MIT](LICENSE). Komponen adaptasi [React Bits](https://github.com/DavidHDev/react-bits) mengikuti [lisensi upstream](https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md). Logo, foto, musik, dan aset proyek mengikuti hak masing-masing pemilik.

# Portofolio Mochamad Noval Alfarizal

Website portofolio pribadi berbasis HTML5, CSS3, dan Vanilla JavaScript dengan integrasi opsional cloud database Supabase — diadaptasi dari contoh proyek program **EKSIS 2026** Departemen P3SI IMSISFO.

## Fitur Utama

- **Responsive Design**: Tata letak adaptif untuk smartphone, tablet, dan desktop.
- **Dark Mode**: Pilihan tema terang dan gelap dengan persistensi di `localStorage`.
- **Portofolio Interaktif**: Filter kategori proyek dan modal detail proyek.
- **Kontak & Buku Tamu**: Validasi client-side, sensor email otomatis, proteksi XSS, dan dukungan Supabase Cloud dengan fallback lokal.

## Tech Stack

- Frontend: HTML5 Semantik, CSS3 (Flexbox & Grid), Vanilla JavaScript.
- Database: Supabase (PostgreSQL Cloud).
- Deployment: Vercel, GitHub Pages, atau Netlify.

## Cara Menjalankan Secara Lokal

1. Buka `index.html` langsung di browser atau gunakan ekstensi Live Server di VS Code.
2. Secara default, fitur buku tamu berjalan menggunakan data simulasi lokal (`localStorage`).

## Konfigurasi Supabase (Opsional)

1. Buat proyek baru di Supabase.
2. Jalankan isi file `supabase_schema.sql` pada menu **SQL Editor**.
3. Salin **Project URL** dan **Anon Key** dari **Project Settings > API**.
4. Masukkan ke objek `SUPABASE_CONFIG` di `assets/js/main.js`.

## Deployment

Unggah repositori ini ke GitHub, lalu hubungkan ke Vercel untuk deploy instan tanpa build step.

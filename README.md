# Portofolio

Portofolio pribadi dibuat dengan React dan Vite. Dua bahasa: Indonesia dan Inggris.

## Jalankan

```bash
npm install
npm run dev
```

Perintah lain:

- `npm run build` bangun situs ke folder `dist/`
- `npm run preview` lihat hasil build
- `npm run lint` cek kode dengan oxlint
- `npm run youtube` tarik subscriber dan views YouTube (butuh `YOUTUBE_API_KEY`)

## Ubah isi

Semua teks, link, dan kontak ada di `src/data/info.js`. Ubah di sana, bukan di komponen.

## Angka YouTube

`scripts/fetch-youtube.mjs` menulis `src/data/youtube-stats.js`. Jangan edit file itu manual.
Tanpa `YOUTUBE_API_KEY`, angka lama tetap dipakai.

Untuk lokal:

```bash
YOUTUBE_API_KEY=isi_key_kamu npm run youtube
```

## Deploy

Deploy otomatis lewat GitHub Actions (`.github/workflows/deploy.yml`):

- tiap push ke `main`
- tiap hari 08:00 WIB, untuk memperbarui angka YouTube

Setup sekali: di repo GitHub, Settings > Pages > Source = GitHub Actions. Lalu isi secret `YOUTUBE_API_KEY` di Settings > Secrets and variables > Actions.

// Semua isi situs ada di sini. Ubah teks di sini, bukan di komponen.

import { youtubeStats as yt } from "./youtube-stats.js";

export const info = {
  name: "Novan Karesa Imawan",
  tagline: "Freelance edit video pendek dan bikin website sederhana.",
  location: "Jogja, DIY",
  education: "Mahasiswa Universitas Amikom Yogyakarta, angkatan 2024",
  photo: "images/profil.webp", // relatif ke folder public/
  email: "nopanpeno@gmail.com",
  whatsapp: "6282225115772", // kode negara tanpa +. Kosong = tombol tidak tampil.
  youtube: "https://www.youtube.com/@JvstNovan_",
  history: [
    { year: "2024 - sekarang", place: "Universitas Amikom Yogyakarta" },
    { year: "2021 - 2024", place: "SMAN 1 Lendah" },
  ],
};

export const services = [
  {
    id: 1,
    title: "Edit video pendek",
    desc: "Shorts, Reels, dan TikTok dari footage mentah atau dibuat dengan AI.",
    points: [
      "Potong jeda dan jump cut",
      "Subtitle yang jelas",
      "Musik yang pas dengan beat",
    ],
  },
  {
    id: 2,
    title: "Website sederhana",
    desc: "Website satu halaman untuk katalog, atau web tools kecil.",
    points: [
      "Katalog dengan tombol WhatsApp",
      "Tools kecil yang langsung bisa dipakai di browser",
    ],
  },
];

// Alur kerja dan harga. Belum ada harga tetap, jadi tulis penawaran saja.
export const process = [
  { id: 1, title: "Kirim brief", desc: "Kirim footage atau ide lewat WhatsApp." },
  { id: 2, title: "Saya kerjakan", desc: "Saya kirim hasil awal, biasanya dalam beberapa hari." },
  { id: 3, title: "Revisi lalu selesai", desc: "Satu putaran revisi gratis, lalu file final dikirim." },
];

export const pricing =
  "Harga menyesuaikan durasi dan tingkat edit. Chat dulu, saya kirim penawaran. Klien pertama dapat harga perkenalan.";

// Website yang saya buat. Semua demo bisa dibuka langsung.
export const webProjects = [
  {
    id: 1,
    title: "Konvertin",
    subtitle: "Konverter file all-in-one",
    desc: "355 tool konversi file, dijelaskan di README proyek.",
    demo: "https://nopanpeno.github.io/Konvertin/",
  },
  {
    id: 2,
    title: "NvanPass",
    subtitle: "Kirim file browser ke browser",
    desc: "Kirim file lewat WebRTC dan QR, tanpa server.",
    demo: "https://nopanpeno.github.io/NvanPass/",
  },
  {
    id: 3,
    title: "NvanQR",
    subtitle: "Generator dan pembaca QR",
    desc: "QR untuk teks dan Wi-Fi, unduh sebagai PNG atau SVG.",
    demo: "https://nopanpeno.github.io/NvanQR/",
  },
  {
    id: 4,
    title: "NvanHub",
    subtitle: "Kumpulan semua proyek",
    desc: "Halaman hub yang merangkum semua web tools saya.",
    demo: "https://nopanpeno.github.io/NvanHub/",
  },
  {
    id: 5,
    title: "NvanPlay",
    subtitle: "Kumpulan game kecil di browser",
    desc: "Game kecil yang langsung bisa dimainkan di browser, tanpa akun.",
    demo: "https://nopanpeno.github.io/NvanPlay/",
  },
];

// Karya video. Yang diisi manual hanya judul, catatan, handle kanal, dan link.
// Subscriber dan views diambil otomatis dari YouTube saat build (lihat scripts/fetch-youtube.mjs).
export const videoSources = [
  {
    id: 1,
    title: "Preset Alight Motion, Vanz Nation",
    note: "Shorts edit tren Mobile Legends, beat-sync ke musik.",
    handle: "@JvstNovan_",
    channel: "https://www.youtube.com/@JvstNovan_",
    items: [
      { title: "PRESET ML — I Will Be Fine", url: "https://www.youtube.com/shorts/4WoOtUT1Fqs" },
      { title: "PRESET ML — Pak Ko Di Style", url: "https://www.youtube.com/shorts/89AnhYjWEGk" },
      { title: "PRESET ML — Rindu Aku Rindu Kamu", url: "https://www.youtube.com/shorts/RVkG5xBwEkI" },
    ],
  },
  {
    id: 2,
    title: "Shorts edukasi, Serae chan.",
    note: "Ide, naskah, produksi AI, dan editing dikerjakan sendiri.",
    handle: "@JvstNovan",
    channel: "https://www.youtube.com/@JvstNovan",
    items: [
      { title: "Kenapa Orang Indonesia Suka Ngaret?", url: "https://www.youtube.com/shorts/Fq1HrKV_MNQ" },
      { title: "Kenapa Ojol Doyan Lewat Jalan Tikus?", url: "https://www.youtube.com/shorts/UjYLdmfJEGE" },
      { title: "KUCING TIDUR 15 JAM?!", url: "https://www.youtube.com/shorts/Nt1PojLb_zU" },
    ],
  },
];

const idOf = (url) => url.split("/shorts/")[1];
const views = (n) => (n == null ? "" : `${n.toLocaleString("id-ID")} views`);
const subs = (n) =>
  n == null
    ? ""
    : `${(n / 1000).toLocaleString("id-ID", { maximumFractionDigits: 1 })} rb subscriber`;

export const videoGroups = videoSources.map((g) => ({
  ...g,
  subs: subs(yt.channels[g.handle]),
  items: g.items.map((v) => ({ ...v, views: views(yt.videos[idOf(v.url)]) })),
}));

// Angka bukti di hero, dihitung dari data YouTube yang sama.
const shortViewCounts = videoSources.flatMap((g) =>
  g.items.map((v) => yt.videos[idOf(v.url)]).filter((n) => n != null),
);
const avgViews = shortViewCounts.length
  ? Math.round(shortViewCounts.reduce((a, b) => a + b, 0) / shortViewCounts.length)
  : null;
const totalSubs = Object.values(yt.channels).reduce((sum, n) => sum + n, 0);

export const proof = [
  { value: avgViews == null ? "" : avgViews.toLocaleString("id-ID"), label: "rata-rata views per Short" },
  { value: `${Math.round(totalSubs / 1000)} rb`, label: "subscriber di dua kanal" },
  { value: String(webProjects.length), label: "website yang bisa dicoba langsung" },
];

export const skills = [
  {
    id: 1,
    title: "Editing video",
    tools: [
      { name: "Alight Motion", level: "Ahli" },
      { name: "CapCut", level: "Menengah" },
    ],
  },
  {
    id: 2,
    title: "Desain",
    tools: [
      { name: "Photoshop", level: "Pemula" },
      { name: "Canva", level: "Pemula" },
    ],
  },
  {
    id: 3,
    title: "Web development",
    tools: [{ name: "HTML, CSS, JavaScript", level: "Menengah" }],
  },
];

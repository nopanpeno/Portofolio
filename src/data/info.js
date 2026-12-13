// Semua isi situs ada di sini. Ubah teks di sini, bukan di komponen.
// Setiap teks punya dua versi: id (Indonesia) dan en (Inggris).
// Nama, foto, kontak, dan link sama untuk keduanya.

import { youtubeStats as yt } from "./youtube-stats.js";

export const LANGS = ["id", "en"];
export const DEFAULT_LANG = "en";

const shared = {
  name: "Novan Karesa Imawan",
  photo: "images/profil.webp", // relatif ke folder public/
  email: "nopanpeno@gmail.com",
  whatsapp: "6282225115772", // kode negara tanpa +. Kosong = tombol tidak tampil.
  youtube: "https://www.youtube.com/@JvstNovan_",
  github: "https://github.com/nopanpeno",
};

// Link demo website. Judul dan deskripsinya ada per bahasa di bawah.
const webLinks = [
  { id: 1, title: "Konvertin", demo: "https://nopanpeno.github.io/Konvertin/" },
  { id: 2, title: "NvanPass", demo: "https://nopanpeno.github.io/NvanPass/" },
  { id: 3, title: "NvanQR", demo: "https://nopanpeno.github.io/NvanQR/" },
  { id: 4, title: "NvanHub", demo: "https://nopanpeno.github.io/NvanHub/" },
  { id: 5, title: "NvanPlay", demo: "https://nopanpeno.github.io/NvanPlay/" },
];

// Link dan judul video sama di semua bahasa, karena judulnya judul asli di YouTube.
// Subscriber dan views diambil otomatis dari YouTube saat build (lihat scripts/fetch-youtube.mjs).
// Script itu membaca videoSources ini, jadi jangan ubah bentuknya.
export const videoSources = [
  {
    id: 1,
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
    handle: "@JvstNovan",
    channel: "https://www.youtube.com/@JvstNovan",
    items: [
      { title: "Kenapa Orang Indonesia Suka Ngaret?", url: "https://www.youtube.com/shorts/Fq1HrKV_MNQ" },
      { title: "Kenapa Ojol Doyan Lewat Jalan Tikus?", url: "https://www.youtube.com/shorts/UjYLdmfJEGE" },
      { title: "KUCING TIDUR 15 JAM?!", url: "https://www.youtube.com/shorts/Nt1PojLb_zU" },
    ],
  },
];

const compact = (n) =>
  new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(n);
// Sama seperti compact, tapi format Indonesia (41,2 rb).
const compactId = (n) =>
  new Intl.NumberFormat("id-ID", { notation: "compact", maximumFractionDigits: 1 }).format(n);

const text = {
  id: {
    lang: "id",
    htmlTitle: "Novan · Editor Video & Pembuat Website",
    metaDescription: "Novan Karesa Imawan, freelance edit video pendek dan bikin website sederhana.",
    tagline: "Potong rapi, ritme pas, siap tayang.",
    location: "Yogyakarta, Indonesia",
    education: "Mahasiswa Universitas Amikom Yogyakarta, angkatan 2024",
    history: [
      { year: "2024 - sekarang", place: "Universitas Amikom Yogyakarta" },
      { year: "2021 - 2024", place: "SMAN 1 Lendah" },
    ],
    services: [
      {
        id: 1,
        title: "Edit video pendek",
        desc: "Shorts, Reels, dan TikTok dari footage mentah atau dibuat dengan AI.",
        points: ["Potong jeda dan jump cut", "Subtitle yang jelas", "Musik yang pas dengan beat"],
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
    ],
    // Alur kerja dan harga. Belum ada harga tetap, jadi tulis penawaran saja.
    process: [
      { id: 1, title: "Kirim brief", desc: "Kirim footage atau ide lewat WhatsApp." },
      { id: 2, title: "Saya kerjakan", desc: "Saya kirim hasil awal, biasanya dalam beberapa hari." },
      { id: 3, title: "Revisi lalu selesai", desc: "Satu putaran revisi gratis, lalu file final dikirim." },
    ],
    pricing:
      "Harga menyesuaikan durasi dan tingkat edit. Chat dulu, saya kirim penawaran. Klien pertama dapat harga perkenalan.",
    webProjects: [
      { subtitle: "Konverter file all-in-one", desc: "355 tool konversi file, dijelaskan di README proyek." },
      { subtitle: "Kirim file browser ke browser", desc: "Kirim file lewat WebRTC dan QR, tanpa server." },
      { subtitle: "Generator dan pembaca QR", desc: "QR untuk teks dan Wi-Fi, unduh sebagai PNG atau SVG." },
      { subtitle: "Kumpulan semua proyek", desc: "Halaman hub yang merangkum semua web tools saya." },
      {
        subtitle: "Kumpulan game kecil di browser",
        desc: "Game kecil yang langsung bisa dimainkan di browser, tanpa akun.",
      },
    ],
    videoGroups: [
      {
        title: "Preset Alight Motion, Vanz Nation",
        note: "Shorts edit tren Mobile Legends, beat-sync ke musik.",
      },
      {
        title: "Shorts edukasi, Serae chan.",
        note: "Ide, naskah, produksi AI, dan editing dikerjakan sendiri.",
      },
    ],
    skills: [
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
          { name: "Figma", level: "Pemula" },
        ],
      },
      {
        id: 3,
        title: "Web development",
        tools: [{ name: "HTML, CSS, JavaScript", level: "Menengah" }],
      },
    ],
    proofLabels: {
      views: "rata-rata views per Short",
      subs: "subscriber di dua kanal",
      sites: "website yang bisa dicoba langsung",
    },
    ui: {
      nav: {
        main: "Utama",
        services: "Jasa",
        work: "Karya",
        about: "Tentang",
        contact: "Hubungi saya",
        open: "Buka menu",
        close: "Tutup menu",
        language: "Pilih bahasa",
      },
      hero: {
        title: (first) => `Saya ${first}. Edit video pendek dan bikin website.`,
        lead: (loc) => `Freelance dari ${loc}. Kirim footage atau ide, saya kerjakan sampai jadi.`,
        photoAlt: (name) => `Foto ${name}`,
      },
      cta: {
        whatsapp: "Chat lewat WhatsApp",
        email: "Kirim email",
        work: "Lihat karya",
        openDemo: "Buka demo",
        preview: "Lihat preview",
        newTab: "Buka di tab baru",
        previewLoading: "Memuat preview…",
        previewHint: "Preview tidak tampil? Buka demo di tab baru.",
        close: "Tutup",
        openChannel: "Buka kanal",
      },
      about: {
        lead: (loc) =>
          `Mahasiswa Amikom Yogyakarta, tinggal di ${loc}. Edit video dan website saya kerjakan sendiri dari ide sampai jadi.`,
        video:
          "Untuk video, saya mengedit Shorts, Reels, dan TikTok, dari footage mentah atau hasil AI. Di kanal sendiri saya juga membuat shorts dengan preset Alight Motion dan shorts edukasi, dari ide dan naskah sampai editing.",
        web: (n) =>
          `Untuk website, saya membuat katalog dengan tombol WhatsApp dan tools kecil yang bisa langsung dipakai di browser. Ada ${n} website yang bisa dicoba langsung di bagian Karya.`,
        skills: "Skill",
        education: "Pendidikan",
      },
      services: {
        title: "Jasa",
        intro: "Dua hal yang saya kerjakan. Contoh hasilnya ada di bagian Karya.",
        process: "Cara kerja",
      },
      works: {
        title: "Karya",
        webHead: "Website yang saya buat",
        videoHead: "Video yang saya edit",
      },
      contact: {
        title: "Punya proyek video atau website?",
        text: "Ceritakan kebutuhanmu. Saya balas dan kasih gambaran pengerjaannya.",
      },
      play: (title) => `Putar: ${title}`,
      footer: (year, name) => `© ${year} ${name}. Semua hak dilindungi.`,
    },
    format: {
      views: (n) => `${n.toLocaleString("id-ID")} views`,
      subs: (n) => `${compactId(n)} subscriber`,
      total: (n) => compactId(n),
      number: (n) => n.toLocaleString("id-ID"),
    },
  },

  en: {
    lang: "en",
    htmlTitle: "Novan · Video Editor & Website Builder",
    metaDescription: "Novan Karesa Imawan, freelance short video editing and simple websites.",
    tagline: "Clean cuts, right rhythm, ready to publish.",
    location: "Yogyakarta, Indonesia",
    education: "Student at Amikom University Yogyakarta, class of 2024",
    history: [
      { year: "2024 - present", place: "Amikom University Yogyakarta" },
      { year: "2021 - 2024", place: "SMAN 1 Lendah" },
    ],
    services: [
      {
        id: 1,
        title: "Short video editing",
        desc: "Shorts, Reels, and TikTok from raw footage or AI-made clips.",
        points: ["Trim pauses and jump cuts", "Clear subtitles", "Music matched to the beat"],
      },
      {
        id: 2,
        title: "Simple websites",
        desc: "A one-page website for a catalog, or a small web tool.",
        points: ["Catalog with a WhatsApp button", "Small tools you can use right in the browser"],
      },
    ],
    process: [
      { id: 1, title: "Send the brief", desc: "Send footage or an idea via WhatsApp." },
      { id: 2, title: "I do the work", desc: "I send a first draft, usually within a few days." },
      { id: 3, title: "Revise, then done", desc: "One free round of revisions, then the final files are sent." },
    ],
    pricing:
      "Price depends on length and edit level. Chat first and I'll send a quote. First-time clients get an intro price.",
    webProjects: [
      { subtitle: "All-in-one file converter", desc: "355 file conversion tools, explained in the project README." },
      { subtitle: "Send files browser to browser", desc: "Send files via WebRTC and QR, no server needed." },
      { subtitle: "QR code generator and reader", desc: "QR codes for text and Wi-Fi, download as PNG or SVG." },
      { subtitle: "A collection of all my projects", desc: "A hub page that gathers all my web tools." },
      {
        subtitle: "A collection of small browser games",
        desc: "Small games you can play right in the browser, no account needed.",
      },
    ],
    videoGroups: [
      {
        title: "Alight Motion presets, Vanz Nation",
        note: "Mobile Legends trend Shorts, beat-synced to the music.",
      },
      {
        title: "Educational Shorts, Serae chan.",
        note: "Idea, script, AI production, and editing all done by me.",
      },
    ],
    skills: [
      {
        id: 1,
        title: "Video editing",
        tools: [
          { name: "Alight Motion", level: "Expert" },
          { name: "CapCut", level: "Intermediate" },
        ],
      },
      {
        id: 2,
        title: "Design",
        tools: [
          { name: "Photoshop", level: "Beginner" },
          { name: "Canva", level: "Beginner" },
          { name: "Figma", level: "Beginner" },
        ],
      },
      {
        id: 3,
        title: "Web development",
        tools: [{ name: "HTML, CSS, JavaScript", level: "Intermediate" }],
      },
    ],
    proofLabels: {
      views: "average views per Short",
      subs: "subscribers across two channels",
      sites: "websites you can try right away",
    },
    ui: {
      nav: {
        main: "Main",
        services: "Services",
        work: "Work",
        about: "About",
        contact: "Contact me",
        open: "Open menu",
        close: "Close menu",
        language: "Choose language",
      },
      hero: {
        title: (first) => `I'm ${first}. I edit short videos and build websites.`,
        lead: (loc) =>
          `Freelancer from ${loc}. Send footage or an idea, and I'll take it all the way to done.`,
        photoAlt: (name) => `Photo of ${name}`,
      },
      cta: {
        whatsapp: "Chat on WhatsApp",
        email: "Send email",
        work: "See my work",
        openDemo: "Open demo",
        preview: "View preview",
        newTab: "Open in new tab",
        previewLoading: "Loading preview…",
        previewHint: "Preview not showing? Open the demo in a new tab.",
        close: "Close",
        openChannel: "Open channel",
      },
      about: {
        lead: (loc) =>
          `Student at Amikom Yogyakarta, based in ${loc}. I do the video editing and websites myself, from idea to finish.`,
        video:
          "For video, I edit Shorts, Reels, and TikTok, from raw footage or AI output. On my own channels I also make Shorts with Alight Motion presets and educational Shorts, from idea and script to final edit.",
        web: (n) =>
          `For websites, I build catalogs with a WhatsApp button and small tools you can use right in the browser. There are ${n} websites you can try right away in the Work section.`,
        skills: "Skills",
        education: "Education",
      },
      services: {
        title: "Services",
        intro: "Two things I do. Examples are in the Work section.",
        process: "How it works",
      },
      works: {
        title: "Work",
        webHead: "Websites I built",
        videoHead: "Videos I edited",
      },
      contact: {
        title: "Have a video or website project?",
        text: "Tell me what you need. I'll reply and give you an idea of how it would go.",
      },
      play: (title) => `Play: ${title}`,
      footer: (year, name) => `© ${year} ${name}. All rights reserved.`,
    },
    format: {
      views: (n) => `${n.toLocaleString("en-US")} views`,
      subs: (n) => `${compact(n)} subscribers`,
      total: (n) => compact(n),
      number: (n) => n.toLocaleString("en-US"),
    },
  },
};

const idOf = (url) => url.split("/shorts/")[1];
const maybe = (n, fn) => (n == null ? "" : fn(n));

// Gabungkan teks sesuai bahasa dengan data YouTube dan data bersama.
export function buildContent(lang) {
  const T = text[lang] ?? text[DEFAULT_LANG];
  const F = T.format;

  const videoGroups = videoSources.map((g, i) => ({
    ...g,
    title: T.videoGroups[i].title,
    note: T.videoGroups[i].note,
    subs: maybe(yt.channels[g.handle], F.subs),
    items: g.items.map((v) => ({ ...v, views: maybe(yt.videos[idOf(v.url)], F.views) })),
  }));

  const webProjects = webLinks.map((w, i) => ({ ...w, ...T.webProjects[i] }));

  // Angka bukti di hero, dihitung dari data YouTube yang sama.
  const shortViewCounts = videoSources.flatMap((g) =>
    g.items.map((v) => yt.videos[idOf(v.url)]).filter((n) => n != null),
  );
  const avgViews = shortViewCounts.length
    ? Math.round(shortViewCounts.reduce((a, b) => a + b, 0) / shortViewCounts.length)
    : null;
  const totalSubs = Object.values(yt.channels).reduce((sum, n) => sum + n, 0);

  const proof = [
    { value: maybe(avgViews, F.number), label: T.proofLabels.views },
    { value: F.total(totalSubs), label: T.proofLabels.subs },
    { value: String(webProjects.length), label: T.proofLabels.sites },
  ];

  return { ...shared, ...T, webProjects, videoGroups, proof };
}

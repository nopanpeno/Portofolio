// Ambil subscriber dan views dari YouTube Data API v3, lalu tulis ke src/data/youtube-stats.js.
// Dijalankan di GitHub Actions sebelum build. Tanpa YOUTUBE_API_KEY, langkah ini dilewati
// dan angka yang sudah ada tetap dipakai.
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { videoSources } from "../src/data/info.js";

const OUT = fileURLToPath(new URL("../src/data/youtube-stats.js", import.meta.url));
const API = "https://www.googleapis.com/youtube/v3";
const KEY = process.env.YOUTUBE_API_KEY;

async function call(resource, params) {
  const url = new URL(`${API}/${resource}`);
  for (const [k, v] of Object.entries({ ...params, key: KEY })) {
    url.searchParams.set(k, v);
  }
  const res = await fetch(url);
  const json = await res.json();
  if (!res.ok) {
    // Pesan error saja yang dicetak, URL berisi API key jadi jangan ikut dicetak.
    throw new Error(`${resource} gagal (${res.status}): ${json.error?.message ?? "tanpa pesan"}`);
  }
  return json;
}

async function main() {
  if (!KEY) {
    console.warn("YOUTUBE_API_KEY belum diisi, angka yang sudah ada dipakai.");
    return;
  }

  const channels = {};
  for (const g of videoSources) {
    if (channels[g.handle] !== undefined) continue;
    const data = await call("channels", { part: "statistics", forHandle: g.handle });
    const item = data.items?.[0];
    if (!item) throw new Error(`Kanal ${g.handle} tidak ditemukan`);
    if (item.statistics.hiddenSubscriberCount) {
      throw new Error(`Jumlah subscriber ${g.handle} disembunyikan`);
    }
    channels[g.handle] = Number(item.statistics.subscriberCount);
  }

  const ids = videoSources.flatMap((g) => g.items.map((v) => v.url.split("/shorts/")[1]));
  const videos = {};
  for (let i = 0; i < ids.length; i += 50) {
    const data = await call("videos", { part: "statistics", id: ids.slice(i, i + 50).join(",") });
    for (const v of data.items ?? []) {
      videos[v.id] = Number(v.statistics.viewCount);
    }
  }

  const missing = ids.filter((id) => videos[id] === undefined);
  if (missing.length) {
    console.warn(`Video tidak ditemukan di API, views dikosongkan: ${missing.join(", ")}`);
  }

  const stats = { updatedAt: new Date().toISOString(), channels, videos };
  await writeFile(
    OUT,
    `// Dibuat otomatis oleh scripts/fetch-youtube.mjs. Jangan diedit manual.\n` +
      `export const youtubeStats = ${JSON.stringify(stats, null, 2)};\n`,
  );
  console.log(`Tersimpan: ${Object.keys(channels).length} kanal, ${Object.keys(videos).length} video`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});

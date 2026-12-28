// Saves the Hijri months of one Gregorian year from the Islamic Network (AlAdhan) API.
// Usage: node scripts/fetch-hijri.mjs 2027
import { writeFile } from "node:fs/promises";

const year = Number(process.argv[2] ?? 2027);
const reports = await Promise.all(
  Array.from({ length: 12 }, async (_, i) => {
    const res = await fetch(`https://api.aladhan.com/v1/gToHCalendar/${i + 1}/${year}?calendarMethod=UAQ`);
    if (!res.ok) throw new Error(`Month ${i + 1}: HTTP ${res.status}`);
    return (await res.json()).data;
  }),
);

const pad = (n) => String(n).padStart(2, "0");
/** Plain spellings that are easy to read: ذوالقعدة -> ذو القعدة, Shaʿbān -> Sha'ban. */
const plainAr = (name) => name.normalize("NFC").replace(/[\u064b-\u0652]/g, "").replace(/^ذو(?=ال)/, "ذو ");
const plainEn = (name) => name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[ʿʾ]/g, "'");
const months = [];
let count = 0;
for (const { hijri, gregorian } of reports.flat()) {
  const [d, m, y] = gregorian.date.split("-").map(Number);
  const hijriDay = Number(hijri.day);
  const first = new Date(Date.UTC(y, m - 1, d - hijriDay + 1));
  const start = `${first.getUTCFullYear()}-${pad(first.getUTCMonth() + 1)}-${pad(first.getUTCDate())}`;
  if (months.at(-1)?.start !== start) {
    months.push({ start, year: Number(hijri.year), month: hijri.month.number, ar: plainAr(hijri.month.ar), en: plainEn(hijri.month.en) });
  }
  // Every day must agree with an independent Umm al-Qura calendar.
  const parts = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { day: "numeric", month: "numeric", year: "numeric", timeZone: "UTC" }).formatToParts(new Date(Date.UTC(y, m - 1, d)));
  const own = ["day", "month", "year"].map((type) => parseInt(parts.find((p) => p.type === type).value, 10)).join("-");
  const api = [hijriDay, hijri.month.number, Number(hijri.year)].join("-");
  if (own !== api) throw new Error(`${gregorian.date}: API says ${api}, Intl says ${own}`);
  count++;
}
await writeFile(new URL(`../lib/hijri-${year}.json`, import.meta.url), `[\n${months.map((m) => `  ${JSON.stringify(m)}`).join(",\n")}\n]\n`);
console.log(`${count} days checked, ${months.length} Hijri months saved`);

/** One searchable part of a page: the page itself (no id) or what stands under one heading. */
export type SearchEntry = { slug: string; page: string; section: string; id: string; heading: string; text: string };
export type SearchHit = SearchEntry & { score: number; excerpt: string };

const words = (q: string) =>
  q
    .toLowerCase()
    .split(/[^\p{L}\p{N}_]+/u)
    .filter(Boolean);

/** Every word must appear somewhere in the part; titles and headings count for more than text. */
export function searchDocs(entries: SearchEntry[], query: string, limit = 12): SearchHit[] {
  const q = words(query);
  if (!q.length) return [];
  const hits: SearchHit[] = [];
  for (const e of entries) {
    const page = e.page.toLowerCase();
    const heading = e.heading.toLowerCase();
    const text = e.text.toLowerCase();
    let score = 0;
    for (const w of q) {
      const inTitle = page.includes(w) ? (e.id ? 3 : 12) : 0;
      const inHeading = heading.includes(w) ? (words(heading).includes(w) ? 9 : 6) : 0;
      const inText = text.includes(w) ? 2 : 0;
      if (!inTitle && !inHeading && !inText) {
        score = 0;
        break;
      }
      score += inTitle + inHeading + inText;
    }
    if (!score) continue;
    const phrase = q.join(" ");
    if (page === phrase || heading === phrase) score += 20;
    hits.push({ ...e, score, excerpt: excerptOf(e.text, q) });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}

/** The part of the text around the first word found. */
function excerptOf(text: string, q: string[]): string {
  const at = Math.min(...q.map((w) => text.toLowerCase().indexOf(w)).filter((i) => i >= 0));
  if (!Number.isFinite(at)) return text.slice(0, 110);
  const from = at < 40 ? 0 : text.indexOf(" ", at - 40) + 1;
  return `${from ? "… " : ""}${text.slice(from, from + 110)}`;
}

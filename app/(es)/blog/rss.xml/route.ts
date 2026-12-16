import { posts, DEFAULT_AUTHOR } from "@/lib/blog";
export const dynamic = "force-static";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export function GET() {
  const items = posts.map((p) => `<item><title>${esc(p.title)}</title><link>https://avenza.io/blog/${p.slug}</link><guid>https://avenza.io/blog/${p.slug}</guid><pubDate>${new Date(p.date + "T12:00:00Z").toUTCString()}</pubDate><category>${p.section}</category><dc:creator>${esc(p.author ?? DEFAULT_AUTHOR)}</dc:creator><description>${esc(p.dek)}</description></item>`).join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/"><channel><title>El Diario de Avenza</title><link>https://avenza.io/blog</link><description>IA y startups del mundo, explicadas para compañías.</description><language>es</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}

import { getAllPosts, type Locale } from "@/lib/blog";

const BASE_URL = "https://www.osvaldorestrepo.dev";

const COPY = {
  en: {
    title: "Osvaldo Restrepo | AI Engineering Blog",
    description:
      "Articles on AI engineering, LLMs, RAG systems, voice AI, and full-stack development by Osvaldo Restrepo. Based in Panama, building globally.",
    language: "en-us",
    blogPath: "/blog",
    feedPath: "/feed.xml",
    readMore: "Read the full article",
    tldr: "TL;DR:",
  },
  es: {
    title: "Osvaldo Restrepo | Blog de ingeniería de IA",
    description:
      "Artículos sobre ingeniería de IA, LLMs, sistemas RAG, IA de voz y desarrollo full-stack, por Osvaldo Restrepo. Desde Panamá, para equipos de todo el mundo.",
    language: "es",
    blogPath: "/es/blog",
    feedPath: "/es/feed.xml",
    readMore: "Leer el artículo completo",
    tldr: "En resumen:",
  },
} as const;

const escapeXml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** RSS 2.0 feed for one language. lastBuildDate is the newest post's date, so the feed only changes when content does. */
export function buildFeed(locale: Locale): Response {
  const t = COPY[locale];
  const posts = getAllPosts(locale);
  // Not posts[0]: a pinned post sorts first regardless of its date.
  const newest = posts.length
    ? new Date(Math.max(...posts.map((p) => new Date(p.frontmatter.date).getTime())))
    : new Date();

  const items = posts
    .map((post) => {
      const url = `${BASE_URL}${post.url}`;
      const { title, description, tldr, date, tags } = post.frontmatter;
      const encoded = tldr
        ? `<content:encoded><![CDATA[<p><strong>${t.tldr}</strong> ${tldr}</p><p>${description}</p><p><a href="${url}">${t.readMore} →</a></p>]]></content:encoded>`
        : "";
      return `
    <item>
      <title><![CDATA[${title}]]></title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description><![CDATA[${description}]]></description>
      ${encoded}
      <pubDate>${new Date(date).toUTCString()}</pubDate>
      <dc:creator>Osvaldo Restrepo</dc:creator>
      <author>me@osvaldorestrepo.dev (Osvaldo Restrepo)</author>
      ${(tags || []).map((tag) => `<category>${escapeXml(tag)}</category>`).join("\n      ")}
    </item>`;
    })
    .join("");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${t.title}</title>
    <link>${BASE_URL}${t.blogPath}</link>
    <description>${t.description}</description>
    <language>${t.language}</language>
    <managingEditor>me@osvaldorestrepo.dev (Osvaldo Restrepo)</managingEditor>
    <webMaster>me@osvaldorestrepo.dev (Osvaldo Restrepo)</webMaster>
    <lastBuildDate>${newest.toUTCString()}</lastBuildDate>
    <atom:link href="${BASE_URL}${t.feedPath}" rel="self" type="application/rss+xml"/>
    <image>
      <url>${BASE_URL}/og.png</url>
      <title>${t.title}</title>
      <link>${BASE_URL}${t.blogPath}</link>
    </image>
    ${items}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "s-maxage=3600, stale-while-revalidate",
    },
  });
}

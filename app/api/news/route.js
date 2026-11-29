const NEWS_FEED_URL = "https://news.google.com/rss/search?q=flood+in+India+when%3A7d&hl=en-IN&gl=IN&ceid=IN:en";
const REQUEST_TIMEOUT_MS = 15000;
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
const RELEVANT_HEADLINE = /flood|inundat|waterlog|monsoon|heavy rain|flash flood|post-flood/i;

function decodeXml(value) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, "\"")
    .replace(/&apos;/g, "'");
}

function readTag(xml, tagName) {
  const tag = new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, "i").exec(xml);
  if (!tag) return null;
  const content = tag[1]
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, "");
  return decodeXml(content).trim();
}

function toNewsItem(itemXml) {
  const title = readTag(itemXml, "title");
  const rawUrl = readTag(itemXml, "link");
  const publishedAt = readTag(itemXml, "pubDate");
  const source = readTag(itemXml, "source");
  if (!title || !rawUrl || !publishedAt || !source || !RELEVANT_HEADLINE.test(title)) return null;

  let url;
  try {
    url = new URL(rawUrl);
  } catch {
    return null;
  }
  const publishedDate = new Date(publishedAt);
  if (url.protocol !== "https:" || Number.isNaN(publishedDate.getTime())) return null;
  if (Date.now() - publishedDate.getTime() > MAX_AGE_MS || publishedDate.getTime() > Date.now() + 60_000) return null;

  return {
    id: url.href,
    title,
    url: url.href,
    source,
    publishedAt: publishedDate.toISOString(),
  };
}

export async function GET() {
  try {
    const response = await fetch(NEWS_FEED_URL, {
      headers: { Accept: "application/rss+xml, application/xml, text/xml" },
      cache: "no-store",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`Flood news feed returned HTTP ${response.status}.`);

    const xml = await response.text();
    const news = Array.from(xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi))
      .map((match) => toNewsItem(match[1]))
      .filter(Boolean)
      .sort((left, right) => Date.parse(right.publishedAt) - Date.parse(left.publishedAt))
      .slice(0, 8);

    return Response.json(
      { retrievedAt: new Date().toISOString(), news },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Could not retrieve flood news headlines:", error);
    return Response.json(
      { error: "Flood news headlines are temporarily unavailable." },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}

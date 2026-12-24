// =============================================================================
//  LIVE YOUTUBE FEED
//  Pulls Baani's most recent uploads from YouTube's public RSS feed (no API key
//  needed) and shapes them for the Videos section. Cached/revalidated hourly so
//  the site always shows her latest videos with real thumbnails.
// =============================================================================

export type YtVideo = {
  title: string;
  href: string;
  img: string;
  meta: string;
};

export const CHANNEL_ID = "UCq7HTXqfB7MGkaT0cnk9dQA"; // @BaanipreetKaur
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const day = 86_400_000;
  const d = Math.floor(diff / day);
  if (d < 1) return "Today";
  if (d < 2) return "Yesterday";
  if (d < 7) return `${d} days ago`;
  const w = Math.floor(d / 7);
  if (d < 30) return w === 1 ? "1 week ago" : `${w} weeks ago`;
  const mo = Math.floor(d / 30);
  if (mo < 12) return mo === 1 ? "1 month ago" : `${mo} months ago`;
  const y = Math.floor(d / 365);
  return y === 1 ? "1 year ago" : `${y} years ago`;
}

function decode(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'");
}

/** Her titles read "Main title | extra | extra": keep the main part. */
function mainTitle(s: string): string {
  const first = s.split("|")[0].trim();
  return first.length >= 8 ? first : s;
}

/** Latest `limit` uploads from Baani's channel. Returns [] on any failure so
 *  the caller can fall back to static content. */
export async function getLatestVideos(limit = 3): Promise<YtVideo[]> {
  try {
    const res = await fetch(FEED_URL, {
      next: { revalidate: 3600 },
      headers: { "Accept-Language": "en-US" },
    });
    if (!res.ok) return [];
    const xml = await res.text();

    const out: YtVideo[] = [];
    // each <entry> is one video
    for (const entry of xml.split("<entry>").slice(1)) {
      const id = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1];
      const title = entry.match(/<title>([^<]*)<\/title>/)?.[1];
      const published = entry.match(/<published>([^<]+)<\/published>/)?.[1];
      if (!id || !title) continue;
      out.push({
        title: mainTitle(decode(title.trim())),
        href: `https://www.youtube.com/watch?v=${id}`,
        img: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        meta: published ? timeAgo(published) : "New",
      });
      if (out.length >= limit) break;
    }
    return out;
  } catch {
    return [];
  }
}

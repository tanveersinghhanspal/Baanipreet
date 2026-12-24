// =============================================================================
//  LIVE NUMBERS
//  Subscribers, videos, followers and posts, read from the official YouTube and
//  Instagram APIs. The keys live in .env.local (never in the code). Until a key
//  is added, or if a service is down, the saved numbers in lib/content.ts are
//  shown instead, rounded down with a "+".
// =============================================================================

import { savedStats } from "./content";
import { CHANNEL_ID } from "./youtube";

export type Stat = { value: number; live: boolean };
export type StatKey = keyof typeof savedStats;
export type Stats = Record<StatKey, Stat>;

/** Ask YouTube/Instagram at most once a minute, however many people visit. */
const REFRESH_SECONDS = 60;

async function readJson(url: string) {
  const res = await fetch(url, {
    next: { revalidate: REFRESH_SECONDS },
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

/** Uses the live number when it is a real count, otherwise the saved one. */
function pick(key: StatKey, live: unknown): Stat {
  const n = Number(live);
  return n > 0 ? { value: n, live: true } : { value: savedStats[key], live: false };
}

async function youtubeCounts() {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return {};
  try {
    const data = await readJson(
      `https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${CHANNEL_ID}&key=${key}`
    );
    return data.items?.[0]?.statistics ?? {};
  } catch (e) {
    console.warn("YouTube numbers unavailable:", (e as Error).message);
    return {};
  }
}

async function instagramCounts() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return {};
  try {
    return await readJson(
      `https://graph.instagram.com/me?fields=followers_count,media_count&access_token=${token}`
    );
  } catch (e) {
    console.warn("Instagram numbers unavailable:", (e as Error).message);
    return {};
  }
}

export async function getStats(): Promise<Stats> {
  const [yt, ig] = await Promise.all([youtubeCounts(), instagramCounts()]);
  return {
    subscribers: pick("subscribers", yt.subscriberCount),
    videos: pick("videos", yt.videoCount),
    followers: pick("followers", ig.followers_count),
    posts: pick("posts", ig.media_count),
  };
}

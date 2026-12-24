// =============================================================================
//  BAANI — "THE JOURNEY" scroll experience content
//  Scenes are the 4 provided images. Shop signs carry the account info that
//  is progressively revealed as you travel down the street.
//  Swap `src` here for girl-removed / extended-street art once available.
//
//  HIGHLIGHTS: the YouTube card + plane use Baani's real thumbnails; the plane's
//  Instagram label uses a photo of Baani alone from /public/photos.
// =============================================================================

import type { YtVideo } from "./youtube";

export const account = {
  instagram: {
    handle: "@baanipreetkaur",
    href: "https://www.instagram.com/baanipreetkaur/?hl=en",
  },
  youtube: {
    handle: "@BaanipreetKaur",
    href: "https://www.youtube.com/@BaanipreetKaur",
  },
};

export type Shop = {
  key: string;
  shop: string;
  platform: "Instagram" | "YouTube" | "Lifestyle";
  account?: string;
  line: string;
  /** follower / subscriber line, filled in by Street with the live numbers */
  meta?: string;
  cta?: string;
  href?: string;
  side: "left" | "right";
  /** scroll progress (0–1) within the street where this sign swings in */
  at: number;
  accent: "terracotta" | "ochre" | "sage";
  /** recent post/video thumbnails for this account (placeholders for now) */
  thumbs?: string[];
};

// Shops that line the street — each is a stop that tells you about an account.
export const shops: Shop[] = [
  {
    key: "insta",
    shop: "Outfits & reels",
    platform: "Instagram",
    account: account.instagram.handle,
    line: "Outfits, reels with friends and family, and every festival we dress up for.",
    cta: "Follow on Instagram",
    href: account.instagram.href,
    side: "left",
    at: 0.3,
    accent: "terracotta",
    // No static thumbnails — the live Instagram embed (InstagramLive) shows her
    // real, current posts, so the sign stays a clean label to avoid mismatched data.
  },
  {
    key: "youtube",
    shop: "The vlogs",
    platform: "YouTube",
    account: account.youtube.handle,
    line: "Travel, hauls, festivals and everyday life in Canada.",
    cta: "Subscribe on YouTube",
    href: account.youtube.href,
    side: "right",
    at: 0.66,
    accent: "ochre",
    // Fallback only: Street swaps in her 3 latest uploads from the live feed.
    thumbs: [
      "https://i.ytimg.com/vi/bgaiI0q8rj8/mqdefault.jpg",
      "https://i.ytimg.com/vi/OCJKZKyFUqo/mqdefault.jpg",
      "https://i.ytimg.com/vi/JajK5jO2HnE/mqdefault.jpg",
    ],
  },
];

/** Small 16:9 thumbnail (hqdefault has black bars above and below). */
export const smallThumb = (v: YtVideo) => v.img.replace("hqdefault", "mqdefault");

// Highlight card that rides behind the plane, swapping as you fly through the
// chapters. The two YouTube stops always show her newest uploads.
export type Highlight = { at: number; label: string; kicker: string; thumb?: string };
export function flightHighlights(latest: YtVideo[]): Highlight[] {
  const stops: Highlight[] = [
    { at: 0.0, label: "Baani’s world", kicker: "Now boarding" },
    { at: 0.28, label: account.instagram.handle, kicker: "On Instagram", thumb: "/photos/baani-yellow.webp" },
  ];
  if (latest[0]) stops.push({ at: 0.62, label: latest[0].title, kicker: "Latest vlog", thumb: smallThumb(latest[0]) });
  if (latest[1]) stops.push({ at: 0.85, label: latest[1].title, kicker: "Watch next", thumb: smallThumb(latest[1]) });
  return stops;
}

export const scenes = {
  hero: "/scenes/hero.png",
  airport: "/scenes/airport.jpg",
  street: "/scenes/street.jpg",
  boardwalk: "/scenes/boardwalk.jpg",
  beach: "/scenes/beach.png",
  shore: "/scenes/shore.png",
  road: "/scenes/road.jpg",
};

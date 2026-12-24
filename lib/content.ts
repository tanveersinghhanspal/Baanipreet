// =============================================================================
//  BAANI — SITE CONTENT
//  Everything editable lives here: copy, links, and images.
//  To use Baani's own photos: drop them in /public and replace the `img()` URLs
//  below with e.g. "/photos/banff.jpg". The layout will adapt automatically.
// =============================================================================

const U = "https://images.unsplash.com/photo-";

/** Build an Unsplash URL with sensible delivery params. */
export const img = (id: string, w = 1400) =>
  `${U}${id}?auto=format&fit=crop&w=${w}&q=80`;

export const site = {
  name: "Baanipreet Kaur",
  short: "Baani",
  role: "Fashion blogger · Stylist · YouTuber",
  location: "India ⇄ Canada",
  tagline: "Fashion, family and travel, all the way from India to Canada.",
  intro:
    "I’m a fashion blogger, stylist and YouTuber. My first video went up in 2016: a shopping haul from Bangkok. In 2019 I moved from India to Canada, and I’ve kept the camera rolling ever since: the big changes, the everyday ones, and every trip in between.",
  email: "baani.rulzz@gmail.com",
  socials: {
    instagram: "https://www.instagram.com/baanipreetkaur/?hl=en",
    youtube: "https://www.youtube.com/@BaanipreetKaur",
  },
};

// The live numbers come from lib/stats.ts. These saved ones (24 Dec 2026) are
// only shown when the live ones can't be read.
export const savedStats = {
  subscribers: 41_800,
  videos: 439,
  followers: 12_300,
  posts: 1_954,
};

// Places with their own vlog. Add one here and the count on the site goes up.
export const countriesVlogged = [
  "India",
  "Canada",
  "USA",
  "Mexico",
  "UK",
  "France",
  "Switzerland",
  "UAE",
  "Thailand",
  "Pakistan",
];

export const tickerWords = [
  "Fashion",
  "Travel vlogs",
  "Festivals",
  "Family",
  "Hauls",
  "Road trips",
  "Good food",
  "India ⇄ Canada",
];

// ---- TRAVEL (horizontal gallery) -------------------------------------------
// Real destinations from Baani's vlogs. Each tile opens the vlog she filmed
// there. Images are scenic, people-free shots stored in /public.
const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const travel = [
  { place: "Banff, Canada", caption: "A birthday straight out of a fairytale", tag: "Mountains", img: "/photos/travel/banff.jpg", href: yt("huMXhJjf4p4") },
  { place: "Jasper, Canada", caption: "Blue water and big mountain views", tag: "Rockies", img: "/photos/travel/jasper.jpg", href: yt("FUl4-6-OTFU") },
  { place: "Paris, France", caption: "Come feel Paris in September", tag: "Europe", img: "/photos/travel/paris.jpg", href: yt("DGaV3BS6Ec8") },
  { place: "Interlaken, Switzerland", caption: "All the way up to the Top of Europe", tag: "Alps", img: "/photos/travel/switzerland.jpg", href: yt("YpXJNCP5pjY") },
  { place: "London, UK", caption: "Big Ben, the London Eye & a Primark run", tag: "City", img: "/photos/travel/london.jpg", href: yt("u_qEE0jLpak") },
  { place: "Dubai, UAE", caption: "Burj Khalifa, a desert safari & Aquaventure", tag: "Skyline", img: "/photos/travel/dubai.jpg", href: yt("IJ7I2GnKj6U") },
  { place: "Bangkok, Thailand", caption: "Chatuchak Market & 7-Eleven finds", tag: "Asia", img: "/photos/travel/bangkok.jpg", href: yt("SdYBYAH9e40") },
  { place: "Riviera Maya, Mexico", caption: "A full-day trip to Chichén Itzá", tag: "Coast", img: "/photos/travel/mexico.jpg", href: yt("4wjmkeHh_X8") },
  { place: "Amritsar, India", caption: "Inside the Golden Temple’s langar kitchen", tag: "Heritage", img: "/photos/travel/amritsar.jpg", href: yt("LovzKk11O4s") },
  { place: "Jaipur, India", caption: "Hawa Mahal, Jantar Mantar & Chokhi Dhani", tag: "Rajasthan", img: "/photos/travel/jaipur.jpg", href: yt("Z802gmUjiek") },
  { place: "Kerala, India", caption: "Drifting through the Alleppey backwaters", tag: "Nature", img: "/photos/travel/kerala.jpg", href: yt("7VEnXr_944I") },
];

// ---- WHAT BAANI LOVES (bento grid) ------------------------------------------
// Six themes on a gap-free grid (4 columns on desktop, 2 on mobile). `images`
// takes one or more photos: several sit side by side in the same tile.
// `pos` sets which part of the photo stays in view when it is cropped.
export type Love = {
  title: string;
  text: string;
  images: { src: string; alt: string; pos?: string }[];
  span: string;
};
export const loves: Love[] = [
  {
    title: "Fashion",
    text: "Flowing gowns, festive colours.",
    images: [
      { src: "/photos/baani-yellow.webp", alt: "Baani in a strapless gold gown", pos: "50% 20%" },
      { src: "/photos/baani-diwali.webp", alt: "Baani in an emerald festive outfit, arranging diyas", pos: "45% 50%" },
    ],
    span: "col-span-2 row-span-2",
  },
  {
    title: "Coffee with friends",
    text: "One cup always turns into three.",
    images: [{ src: img("1495474472287-4d71bcdd2085", 1200), alt: "Three friends bringing their coffees together" }],
    span: "col-span-2 row-span-2",
  },
  {
    title: "Meeting friends",
    text: "Good views, better company.",
    images: [{ src: img("1529156069898-49953e39b3ac", 1200), alt: "Three friends seen from behind, arms around each other, looking out at the view", pos: "50% 60%" }],
    span: "row-span-2",
  },
  {
    title: "Sunlight",
    text: "Best enjoyed at golden hour.",
    images: [{ src: img("1500382017468-9049fed747ef", 1400), alt: "Low sun over a golden field", pos: "50% 62%" }],
    span: "col-span-2",
  },
  {
    title: "Family",
    text: "The best part of every day.",
    images: [{ src: "/photos/baani-family.jpg", alt: "Baani and her husband in front of a marigold haldi backdrop", pos: "50% 20%" }],
    span: "row-span-2",
  },
  {
    title: "New places",
    text: "Window seat, please.",
    images: [{ src: img("1436491865332-7a61a109cc05", 1200), alt: "Aeroplane wing above sunlit clouds", pos: "50% 60%" }],
    span: "col-span-2",
  },
];

// ---- FOOD (marquee columns) -------------------------------------------------
export const food = [
  { name: "Sunday brunch", img: img("1517248135467-4c7edcad34c4", 700) },
  { name: "Street bites", img: img("1414235077428-338989a2e8c0", 700) },
  { name: "Slow dinners", img: img("1476224203421-9ac39bcb3327", 700) },
  { name: "Fresh & bright", img: img("1504674900247-0877df9cc836", 700) },
  { name: "Weekend bakes", img: img("1533777324565-a040eb52facd", 700) },
  { name: "Comfort plates", img: img("1519058082700-08a0b56da9b4", 700) },
];

// ---- VIDEOS -----------------------------------------------------------------
// Only shown if the live YouTube feed can't be reached (see lib/youtube.ts).
export const videos = [
  {
    title: "The India Series Ends Here!",
    meta: "Travel vlog",
    img: "https://i.ytimg.com/vi/bgaiI0q8rj8/hqdefault.jpg",
    href: yt("bgaiI0q8rj8"),
  },
  {
    title: "Delhi Shopping Diaries",
    meta: "Shopping",
    img: "https://i.ytimg.com/vi/OCJKZKyFUqo/hqdefault.jpg",
    href: yt("OCJKZKyFUqo"),
  },
  {
    title: "Masi's Ghar, Family Ka Pyaar & Bahut Saara Khana!",
    meta: "Family",
    img: "https://i.ytimg.com/vi/JajK5jO2HnE/hqdefault.jpg",
    href: yt("JajK5jO2HnE"),
  },
];

// ---- INSTAGRAM GRID ---------------------------------------------------------
export const gram = [
  img("1506905925346-21bda4d32df4", 600),
  img("1524504388940-b1c1722653e1", 600),
  img("1470071459604-3b5ec3a7fe05", 600),
  img("1493976040374-85c8e12f0c0e", 600),
  img("1517841905240-472988babdf9", 600),
  img("1441974231531-c6227db76b6e", 600),
  img("1540202404-a2f29016b523", 600),
  img("1571896349842-33c89424de2d", 600),
];

// ---- BRAND COLLABORATIONS ---------------------------------------------------
// Paid partnerships. Real brand logos live in /public/brands; local brands with
// no clean logo render as a styled wordmark (no `logo` field).
export const brands = [
  { name: "Walmart", logo: "/brands/walmart.svg", href: "https://www.walmart.ca", note: "Back to school" },
  { name: "Teddy Blake", logo: "/brands/teddy-blake.png", href: "https://www.instagram.com/teddy_blake/" },
  { name: "Madam Glam", logo: "/brands/madam-glam.svg", href: "https://www.instagram.com/madam_glam/" },
  { name: "Duvolle", logo: "/brands/duvolle.png", href: "https://www.instagram.com/duvolleusa/" },
  { name: "Pehnaawaa", logo: "/brands/pehnaawaa.png", href: "https://pehnaawaa.com" },
  { name: "Delhi Social Club", sub: "& Café", href: site.socials.instagram },
  { name: "Urban Eats", href: site.socials.instagram },
  { name: "SuperJynHoor", href: "https://www.instagram.com/superjynhoor/" },
  { name: "FSJ Magnets", href: "https://www.instagram.com/fsjmagnets/" },
];

// Portrait used in the About section
export const portrait = "/photos/baani-beach.webp";
export const heroImages = [
  img("1454496522488-7a8e488e8606", 1000), // mountain — keep
  "/photos/food-pasta.webp", // food (top-right)
  "/photos/baani-yellow.webp", // Baani — yellow dress (bottom-left)
  "/photos/baani-diwali.webp", // Baani — Diwali (bottom-right)
];

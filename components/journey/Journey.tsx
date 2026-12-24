"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { account, scenes } from "@/lib/journey";
import type { YtVideo } from "@/lib/youtube";
import { IntroSky } from "./IntroSky";
import { SkyPlane } from "./SkyPlane";
import { Street } from "./Street";
import { Scene } from "./Scene";
import { ScrollProgress } from "@/components/ScrollProgress";
import { InstagramIcon, YoutubeIcon, ArrowUpRight } from "@/components/icons";
import { Magnetic } from "@/components/motion";

export function Journey({ latest }: { latest: YtVideo[] }) {
  return (
    <>
      <IntroSky />
      <ScrollProgress />
      <SkyPlane latest={latest} />
      <JourneyHeader />

      <main className="bg-cream">
        <Opening />
        <Street latest={latest} />

        <Scene
          id="water"
          src={scenes.beach}
          ratio="802 / 601"
          imgMaxW="max-w-[480px]"
          alt="Baani in a white dress on a turquoise beach"
          side="right"
          eyebrow="Chapter two"
          title={<>Sun, sea <span className="italic text-terracotta">&amp; stillness</span></>}
          text="Isla Mujeres in Mexico, a beach resort in Goa, and a cruise for our tenth anniversary. Give me the sea, a good dress and nowhere to be, and I’m happy."
        >
          <HighlightStrip />
        </Scene>

        <Scene
          id="road"
          src={scenes.shore}
          ratio="933 / 912"
          imgMaxW="max-w-[440px]"
          alt="Baani sitting on the shore looking out at the water"
          side="left"
          eyebrow="Chapter three"
          title={<>One eye on the <span className="italic text-terracotta">next horizon</span></>}
          text="The next trip, the next outfit, the next big family celebration: it all ends up on camera. If you’ve come this far with me, stay for what’s next. I’d love to have you."
        >
          <FollowCTA />
        </Scene>
      </main>

      <Footer />
    </>
  );
}

/* ---------- Opening ---------- */
function Opening() {
  const reduce = useReducedMotion();
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center bg-cream py-[12vh]"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        {/* text */}
        <div className="text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xs font-semibold uppercase tracking-[0.35em] text-terracotta"
          >
            Fashion · Travel · Family · Food
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 display-hero text-[26vw] leading-[0.82] text-ink sm:text-[18vw] lg:text-[13rem]"
          >
            Baani
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.9 }}
            className="mx-auto mt-5 max-w-md text-balance text-base text-ink-2 lg:mx-0 sm:text-lg"
          >
            From Delhi’s markets to Alberta’s mountains. Scroll down and come along.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 1 }}
            className="mt-8 flex flex-col items-center gap-2 text-ink-2 lg:items-start"
          >
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.3em]">
              Scroll to travel
            </span>
            <div className="flex h-9 w-5 justify-center rounded-full border border-ink/30 pt-1.5">
              <motion.span
                className="h-1.5 w-1 rounded-full bg-terracotta"
                animate={reduce ? {} : { y: [0, 8, 0], opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </div>

        {/* airport postcard */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-[320px] sm:max-w-[380px]"
        >
          <div className="absolute -inset-3 -z-10 rounded-[2.4rem] bg-blush/40 blur-xl" />
          <div
            className="relative overflow-hidden rounded-[2rem] border-4 border-paper shadow-[0_50px_90px_-45px_rgba(33,29,23,0.55)]"
            style={{ aspectRatio: "896 / 1200" }}
          >
            <Image
              src={scenes.hero}
              alt="Baani at the airport with her suitcase as a plane takes off outside"
              fill
              priority
              sizes="380px"
              className="object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Header ---------- */
function JourneyHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
        <a href="#top" className="font-display text-xl font-medium text-ink">
          Baani<span className="font-script text-terracotta">preet</span>
        </a>
        <div className="flex items-center gap-2">
          <Link
            href="/explore"
            className="mr-1 hidden rounded-full border border-ink/20 px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper sm:inline-flex"
          >
            The full site
          </Link>
          <a
            href={account.instagram.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>
          <a
            href={account.youtube.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            <YoutubeIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}

/* ---------- Highlight strip — real country vlogs (links, no thumbnails) ---------- */
function HighlightStrip() {
  const items = [
    { label: "Isla Mujeres, Mexico", href: "https://www.youtube.com/watch?v=A2aV08x9_T8" },
    { label: "Dubai, UAE", href: "https://www.youtube.com/watch?v=TnxWGMYuPP8" },
    { label: "Bangkok, Thailand", href: "https://www.youtube.com/watch?v=dHBm-T6rLVU" },
    { label: "London, UK", href: "https://www.youtube.com/watch?v=u_qEE0jLpak" },
  ];
  return (
    <div className="mt-8 flex flex-wrap gap-2 lg:justify-end">
      {items.map((v, i) => (
        <motion.a
          key={v.href}
          href={v.href}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 * i, duration: 0.5 }}
          className="group inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-4 py-1.5 text-xs font-medium text-ink-2 shadow-sm transition-colors hover:border-terracotta/40 hover:text-terracotta"
        >
          <YoutubeIcon className="h-3.5 w-3.5 text-terracotta" />
          {v.label}
          <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
        </motion.a>
      ))}
    </div>
  );
}

/* ---------- Follow CTA ---------- */
function FollowCTA() {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <Magnetic strength={0.4}>
        <a
          href={account.instagram.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-terracotta-2"
        >
          <InstagramIcon className="h-4 w-4" /> Follow {account.instagram.handle}
        </a>
      </Magnetic>
      <a
        href={account.youtube.href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
      >
        <YoutubeIcon className="h-4 w-4" /> Subscribe on YouTube
      </a>
      <Link
        href="/explore"
        className="inline-flex w-full items-center gap-2 text-sm font-semibold text-ink-2 underline-offset-4 transition-colors hover:text-terracotta hover:underline sm:w-auto"
      >
        or explore the full site →
      </Link>
    </div>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="bg-ink px-6 py-12 text-center text-paper">
      <p className="font-display text-2xl">
        Baani<span className="font-script text-ochre">preet</span> Kaur
      </p>
      <p className="mt-2 text-sm text-paper/60">
        Fashion · Travel · Family · Food | India ⇄ Canada
      </p>
      <div className="mt-5 flex justify-center gap-3">
        <a href={account.instagram.href} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full border border-paper/25 transition-colors hover:bg-paper hover:text-ink">
          <InstagramIcon className="h-4 w-4" />
        </a>
        <a href={account.youtube.href} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="flex h-10 w-10 items-center justify-center rounded-full border border-paper/25 transition-colors hover:bg-paper hover:text-ink">
          <YoutubeIcon className="h-4 w-4" />
        </a>
      </div>
      <p className="mt-6 text-xs text-paper/40">© {new Date().getFullYear()} · Made with warmth</p>
    </footer>
  );
}

"use client";

import Image from "next/image";
import { site, videos } from "@/lib/content";
import type { YtVideo } from "@/lib/youtube";
import { ArrowUpRight, PlayIcon, YoutubeIcon } from "./icons";
import { Reveal, TiltCard } from "./motion";

export function Videos({ items }: { items?: YtVideo[] }) {
  // live uploads from her channel; fall back to static content if the feed fails
  const list = items && items.length ? items : videos;
  return (
    <section id="watch" className="scroll-mt-24 py-24 sm:py-32">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <span className="eyebrow">
                <YoutubeIcon className="h-4 w-4" /> On YouTube
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 display-heading text-4xl text-ink sm:text-5xl lg:text-6xl">
                Fresh from <span className="italic text-terracotta">my channel.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <a
              href={site.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
              data-cursor="hover"
            >
              Subscribe on YouTube
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3" style={{ perspective: "1200px" }}>
          {list.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <TiltCard max={7}>
                <a
                  href={v.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block overflow-hidden rounded-[1.4rem] border border-line bg-paper shadow-[0_30px_60px_-40px_rgba(33,29,23,0.5)]"
                  data-cursor="hover"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={v.img}
                      alt={v.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-ink/15 transition-colors group-hover:bg-ink/30" />
                    <div className="absolute inset-0 grid place-items-center">
                      <span className="grid h-16 w-16 place-items-center rounded-full bg-paper/90 text-terracotta shadow-lg transition-transform duration-300 group-hover:scale-110">
                        <PlayIcon className="ml-0.5 h-6 w-6" />
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3 p-5">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
                        {v.meta}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-medium text-ink">
                        {v.title}
                      </h3>
                    </div>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-ink-2 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </a>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

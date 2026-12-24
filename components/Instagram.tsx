"use client";

import Image from "next/image";
import { gram, site } from "@/lib/content";
import { InstagramIcon, ArrowUpRight } from "./icons";
import { Reveal } from "./motion";

export function Instagram() {
  return (
    <section className="scroll-mt-24 bg-cream-2/40 py-24 sm:py-32">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <span className="eyebrow">
                <InstagramIcon className="h-4 w-4" /> @baanipreetkaur
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 display-heading text-4xl text-ink sm:text-5xl lg:text-6xl">
                Currently on <span className="italic text-terracotta">the grid.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <a
              href={site.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-terracotta-2"
              data-cursor="hover"
            >
              Follow along
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {gram.map((src, i) => (
            <Reveal key={src} delay={(i % 4) * 0.05} y={20}>
              <a
                href={site.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-square overflow-hidden rounded-xl border border-line"
                data-cursor="hover"
              >
                <Image
                  src={src}
                  alt={`Instagram post ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 grid place-items-center bg-ink/0 opacity-0 transition-all duration-300 group-hover:bg-ink/40 group-hover:opacity-100">
                  <InstagramIcon className="h-7 w-7 text-paper" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

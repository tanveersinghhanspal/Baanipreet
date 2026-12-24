"use client";

import { brands, site } from "@/lib/content";
import { Star, ArrowUpRight } from "./icons";
import { Reveal } from "./motion";

export function Brands() {
  return (
    <section id="work" className="scroll-mt-24 bg-cream-2/40 py-24 sm:py-32">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Reveal>
              <span className="eyebrow">
                <Star className="h-4 w-4" /> Paid partnerships
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 display-heading text-4xl text-ink sm:text-5xl lg:text-6xl">
                Brands I&rsquo;ve <span className="italic text-terracotta">worked with.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-xs text-sm leading-relaxed text-ink/60">
              A few of the names behind my paid campaigns, from global labels to
              local favourites. And many more to count.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {brands.map((b, i) => (
            <Reveal key={b.name} delay={(i % 5) * 0.05} y={20}>
              <a
                href={b.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${b.name} — paid collaboration`}
                data-cursor="hover"
                className="group relative grid h-28 place-items-center overflow-hidden rounded-2xl border border-line bg-paper px-5 transition-all duration-300 hover:-translate-y-1 hover:border-terracotta/30 hover:shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)] sm:h-32"
              >
                {b.note && (
                  <span className="absolute left-3 top-3 rounded-full bg-terracotta/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-terracotta">
                    {b.note}
                  </span>
                )}

                {b.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={b.logo}
                    alt={`${b.name} logo`}
                    className="max-h-12 w-auto max-w-[78%] object-contain opacity-60 grayscale transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0 sm:max-h-14"
                  />
                ) : (
                  <span className="text-center leading-tight text-ink/55 transition-colors duration-300 group-hover:text-ink">
                    <span className="display-heading block text-xl sm:text-2xl">{b.name}</span>
                    {"sub" in b && b.sub && (
                      <span className="mt-0.5 block text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/40">
                        {b.sub}
                      </span>
                    )}
                  </span>
                )}
              </a>
            </Reveal>
          ))}

          {/* and many more */}
          <Reveal delay={0.05} y={20}>
            <div className="grid h-28 place-items-center rounded-2xl border border-dashed border-terracotta/40 bg-terracotta/[0.04] px-4 text-center sm:h-32">
              <span className="text-sm font-semibold text-terracotta">
                + many more
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink/55">
            <span>Interested in a collaboration?</span>
            <a
              href={`mailto:${site.email}`}
              data-cursor="hover"
              className="font-semibold text-terracotta hover:text-terracotta-2"
            >
              Email me
            </a>
            <span>or</span>
            <a
              href={site.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              className="group inline-flex items-center gap-1 font-semibold text-terracotta hover:text-terracotta-2"
            >
              message me on Instagram
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

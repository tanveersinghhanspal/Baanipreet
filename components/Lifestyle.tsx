"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { loves } from "@/lib/content";
import { Reveal } from "./motion";
import { Star } from "./icons";

export function Lifestyle() {
  return (
    <section id="lifestyle" className="scroll-mt-24 py-24 sm:py-32">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Reveal>
              <span className="eyebrow">
                <Star className="h-3.5 w-3.5" /> Lifestyle
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 display-heading text-4xl text-ink sm:text-5xl lg:text-6xl">
                What Baani{" "}
                <span className="italic text-terracotta">loves.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-xs text-sm text-muted">
              Beautiful dresses, good coffee, new places, and the people who
              make all of it better.
            </p>
          </Reveal>
        </div>

        {/* `grid-flow-dense` lets the tall tiles backfill, so no cell is empty */}
        <div className="mt-12 grid auto-rows-[150px] grid-flow-dense grid-cols-2 gap-4 sm:auto-rows-[220px] sm:gap-5 lg:grid-cols-4">
          {loves.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, scale: 0.96, y: 24 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative overflow-hidden rounded-2xl border border-line ${item.span}`}
              data-cursor="hover"
            >
              <div className="absolute inset-0 flex gap-1 bg-paper">
                {item.images.map((photo) => (
                  <div
                    key={photo.src}
                    className={`relative min-w-0 flex-1 overflow-hidden ${
                      item.images.length > 1
                        ? "transition-[flex-grow] duration-700 ease-out hover:grow-[1.5]"
                        : ""
                    }`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes={
                        item.span.includes("col-span-2") && item.images.length === 1
                          ? "(max-width: 1024px) 100vw, 50vw"
                          : "(max-width: 1024px) 50vw, 33vw"
                      }
                      style={{ objectPosition: photo.pos }}
                      className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                    />
                  </div>
                ))}
              </div>
              {/* dark fade so the caption stays readable on any photo */}
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(33,29,23,0.85),rgba(33,29,23,0.35)_32%,transparent_62%)]" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 text-paper sm:p-5">
                <h3 className="font-display text-lg font-medium leading-tight sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs opacity-90 sm:text-sm">
                  {item.text}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { motion, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import type { Shop } from "@/lib/journey";
import { InstagramIcon, YoutubeIcon, ArrowUpRight, Star } from "@/components/icons";

const accentMap = {
  terracotta: { bg: "bg-terracotta", on: "text-paper", text: "text-terracotta", ring: "ring-terracotta/30" },
  ochre: { bg: "bg-ochre", on: "text-ink", text: "text-ochre-2", ring: "ring-ochre/30" },
  sage: { bg: "bg-sage", on: "text-ink", text: "text-sage", ring: "ring-sage/30" },
} as const;

function PlatformIcon({ platform, className }: { platform: Shop["platform"]; className?: string }) {
  if (platform === "Instagram") return <InstagramIcon className={className} />;
  if (platform === "YouTube") return <YoutubeIcon className={className} />;
  return <Star className={className} />;
}

/**
 * A hanging shop sign. It swings in (pendulum) and drifts past as the street's
 * scroll progress moves through its `at` window.
 */
export function ShopSign({
  shop,
  progress,
}: {
  shop: Shop;
  progress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const a = accentMap[shop.accent];

  // window of visibility around shop.at
  const start = shop.at - 0.14;
  const peak = shop.at;
  const end = shop.at + 0.16;

  const opacity = useTransform(progress, [start, peak - 0.02, end - 0.02, end + 0.04], [0, 1, 1, 0]);
  // drift upward slightly as you "walk past"
  const y = useTransform(progress, [start, end + 0.04], reduce ? [0, 0] : [40, -60]);
  // pendulum swing settling to rest
  const rotate = useTransform(
    progress,
    [start, start + 0.05, start + 0.09, peak],
    reduce ? [0, 0, 0, 0] : [shop.side === "left" ? -14 : 14, 8, -4, 0]
  );

  const sideClass = shop.side === "left" ? "left-[4%] sm:left-[8%]" : "right-[4%] sm:right-[8%]";

  return (
    <motion.div
      style={{ opacity, y }}
      className={`absolute top-[22%] ${sideClass} z-20 w-[88vw] max-w-[340px] sm:w-[340px]`}
    >
      {/* bracket the sign hangs from */}
      <div className="mx-auto mb-0 flex flex-col items-center">
        <div className="h-6 w-[2px] bg-ink/50" />
        <div className="h-2 w-2 rounded-full bg-ink/60" />
      </div>

      <motion.div
        style={{ rotate }}
        className={`origin-top rounded-2xl border border-white/60 bg-paper p-5 shadow-[0_30px_60px_-20px_rgba(33,29,23,0.75)] ring-1 ${a.ring}`}
      >
        <div className="flex items-center gap-2">
          <span className={`inline-flex h-8 w-8 items-center justify-center rounded-full ${a.bg} ${a.on}`}>
            <PlatformIcon platform={shop.platform} className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <p className="font-display text-lg font-medium text-ink">{shop.shop}</p>
            {shop.account && (
              <p className={`text-xs font-semibold ${a.text}`}>{shop.account}</p>
            )}
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-ink-2">{shop.line}</p>

        {shop.meta && (
          <p className="mt-2 text-[0.7rem] font-medium uppercase tracking-[0.12em] text-muted">
            {shop.meta}
          </p>
        )}

        {shop.thumbs && shop.thumbs.length > 0 && (
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            {shop.thumbs.map((t, i) => (
              <span
                key={i}
                className="relative block aspect-square overflow-hidden rounded-lg ring-1 ring-line"
              >
                <Image src={t} alt="" fill sizes="110px" className="object-cover" />
              </span>
            ))}
          </div>
        )}

        {shop.cta && shop.href && (
          <a
            href={shop.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`pointer-events-auto mt-4 inline-flex items-center gap-2 rounded-full ${a.bg} px-4 py-2 text-sm font-semibold ${a.on} transition-transform hover:scale-[1.03]`}
          >
            {shop.cta}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        )}
      </motion.div>
    </motion.div>
  );
}

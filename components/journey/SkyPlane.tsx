"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useMemo, useState } from "react";
import { flightHighlights, type Highlight } from "@/lib/journey";
import type { YtVideo } from "@/lib/youtube";

/**
 * A little airliner that flies across the top of the viewport as you scroll the
 * whole page, trailing a highlight card (thumbnail + label) that swaps per
 * chapter — a rotating peek at Baani's latest posts.
 */
export function SkyPlane({ latest }: { latest: YtVideo[] }) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const x = useTransform(scrollYProgress, [0, 1], ["-12vw", "88vw"]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], ["0vh", "5vh", "-2vh"]);
  const tilt = useTransform(scrollYProgress, [0, 0.5, 1], [-4, 3, -3]);

  const stops = useMemo(() => flightHighlights(latest), [latest]);
  const [hl, setHl] = useState<Highlight>(stops[0]);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    let next = stops[0];
    for (const h of stops) if (v >= h.at) next = h;
    setHl((prev) => (prev.label === next.label ? prev : next));
  });

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[26vh] overflow-hidden">
      {/* a whisper of sky so the plane reads over the warm stage */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#bcd6e2]/55 via-[#d7e6ec]/20 to-transparent" />

      <motion.div
        style={{ x, y, rotate: reduce ? 0 : tilt }}
        className="absolute left-0 top-[6vh] flex items-center"
      >
        {/* trailing highlight card */}
        <div className="mr-2 flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={hl.label}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2 rounded-2xl border border-white/60 bg-ink/75 p-1.5 pr-3.5 text-paper shadow-[0_14px_30px_-14px_rgba(33,29,23,0.8)] backdrop-blur-sm"
            >
              {hl.thumb && (
                <span className="relative block h-9 w-9 shrink-0 overflow-hidden rounded-xl ring-1 ring-white/40">
                  <Image src={hl.thumb} alt="" fill sizes="36px" className="object-cover" />
                </span>
              )}
              <span className="leading-tight">
                <span className="block text-[0.55rem] font-bold uppercase tracking-[0.16em] text-ochre">
                  {hl.kicker}
                </span>
                <span className="block max-w-[190px] truncate text-xs font-semibold">
                  {hl.label}
                </span>
              </span>
            </motion.div>
          </AnimatePresence>
          <span className="h-px w-6 bg-white/50" />
        </div>

        {/* the plane */}
        <div className={reduce ? "" : "animate-floaty"}>
          <Plane className="h-12 w-auto drop-shadow-[0_8px_16px_rgba(33,29,23,0.45)] sm:h-14" />
        </div>
      </motion.div>

      {/* dashed contrail */}
      <svg className="absolute inset-0 h-full w-full" aria-hidden>
        <motion.line
          x1="0"
          x2="100%"
          y1="12%"
          y2="12%"
          stroke="rgba(33,29,23,0.22)"
          strokeWidth="2"
          strokeDasharray="2 10"
          strokeLinecap="round"
          style={{ pathLength: scrollYProgress }}
        />
      </svg>
    </div>
  );
}

function Plane({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 60" className={className} aria-label="Airplane" role="img">
      <path d="M12 30 L2 12 L20 26 Z" fill="#c15b34" />
      <path d="M28 30 L18 46 L40 34 Z" fill="#a4451f" />
      <path
        d="M18 30 C40 20, 78 20, 104 27 C112 29, 112 31, 104 33 C78 40, 40 40, 18 30 Z"
        fill="#fffdf8"
        stroke="#e6d9c4"
        strokeWidth="1.2"
      />
      <path d="M96 27.5 C104 28, 110 29, 112 30 C110 31, 104 32, 96 32.5 Z" fill="#c8992f" />
      <path d="M52 31 L60 48 L86 33 Z" fill="#f1e3cb" stroke="#e6d9c4" strokeWidth="1" />
      <g fill="#7d8a68">
        <circle cx="60" cy="29" r="1.4" />
        <circle cx="67" cy="28.6" r="1.4" />
        <circle cx="74" cy="28.4" r="1.4" />
        <circle cx="81" cy="28.6" r="1.4" />
        <circle cx="88" cy="29" r="1.4" />
      </g>
    </svg>
  );
}

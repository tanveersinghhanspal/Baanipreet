"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Cinematic entrance: a dreamy pastel sky (the user's own photo) covers the
 * site; a plane climbs from the bottom to the top leaving a smoke trail down
 * the centre; the trail "tears" the sky and the two halves slide apart to
 * reveal the website behind. It only starts once the plane and the sky have
 * loaded, so the plane is never missing on a first visit.
 */

const RISE = 1.4;          // s — plane from below the screen to fully off the top
const SPLIT_DELAY = 1.0;   // s — when the halves begin to part
const SPLIT_DUR = 0.7;     // s — how long the split takes
const TOTAL_MS = 1800;     // remove overlay this long after take-off
const MAX_WAIT_MS = 4000;  // on a very slow connection, start anyway

const SKY_URL = "/intro/sky.jpg"; // plane-free pastel cloudscape (cropped)
const PLANE_URL = "/intro/plane.webp"; // small copy of plane.png, ready to serve
const SKY_POS = "50% 50%";
const SKY_FALLBACK = "linear-gradient(180deg,#cdd8f0 0%,#e7c1d6 55%,#f6cbb2 100%)";

function loadImage(src: string) {
  const img = new window.Image();
  img.src = src;
  return img.decode().catch(() => {});
}

export function IntroSky() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (reduce) {
      setShow(false);
      return;
    }
    document.body.style.overflow = "hidden";
    let cancelled = false;
    const start = () => {
      if (!cancelled) setReady(true);
    };
    Promise.all([loadImage(PLANE_URL), loadImage(SKY_URL)]).then(start);
    const giveUp = setTimeout(start, MAX_WAIT_MS);
    return () => {
      cancelled = true;
      clearTimeout(giveUp);
      document.body.style.overflow = "";
    };
  }, [reduce]);

  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => setShow(false), TOTAL_MS);
    return () => clearTimeout(t);
  }, [ready]);

  useEffect(() => {
    if (!show) document.body.style.overflow = "";
  }, [show]);

  if (!show) return null;

  const splitEase = [0.76, 0, 0.24, 1] as const;
  const skyLayer = {
    backgroundImage: `url(${SKY_URL})`,
    backgroundSize: "cover",
    backgroundPosition: SKY_POS,
  } as const;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden" aria-hidden>
      {/* LEFT sky half (inner layer is full-viewport-width so the two halves
          reconstruct one seamless sky) */}
      <motion.div
        className="absolute inset-y-0 left-0 w-[51vw] overflow-hidden"
        style={{ background: SKY_FALLBACK }}
        initial={{ x: 0 }}
        animate={{ x: ready ? "-101%" : 0 }}
        transition={{ delay: SPLIT_DELAY, duration: SPLIT_DUR, ease: splitEase }}
      >
        <div className="absolute inset-y-0 left-0 w-screen" style={skyLayer} />
      </motion.div>

      {/* RIGHT sky half */}
      <motion.div
        className="absolute inset-y-0 right-0 w-[51vw] overflow-hidden"
        style={{ background: SKY_FALLBACK }}
        initial={{ x: 0 }}
        animate={{ x: ready ? "101%" : 0 }}
        transition={{ delay: SPLIT_DELAY, duration: SPLIT_DUR, ease: splitEase }}
      >
        <div className="absolute inset-y-0 right-0 w-screen" style={skyLayer} />
      </motion.div>

      {/* PLANE (user's image) climbs from the bottom, trailing a slim smoke line
          that stays strictly BEHIND the plane (emitted from its tail). */}
      <motion.div
        className="absolute left-1/2 top-1/2 z-30"
        initial={{ x: "-50%", y: "66vh", opacity: 0 }}
        animate={ready ? { x: "-50%", y: "-120vh", opacity: 1 } : undefined}
        transition={{
          y: { duration: RISE, ease: [0.42, 0, 0.72, 1] },
          opacity: { duration: 0.3 },
        }}
      >
        <motion.div
          className="relative"
          animate={ready ? { rotate: [0, -2.5, 1.5, -1, 0] } : undefined}
          transition={{ duration: RISE, ease: "easeInOut" }}
        >
          {/* slim smoke trail — behind the plane, from the tail downward */}
          <motion.div
            className="pointer-events-none absolute left-1/2 top-[58%] -z-10 -translate-x-1/2 rounded-full"
            style={{
              width: "22px",
              height: "190vh",
              background:
                "linear-gradient(to bottom, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.6) 24%, rgba(255,255,255,0.25) 58%, rgba(255,255,255,0) 100%)",
              filter: "blur(6px)",
            }}
            initial={{ opacity: 0.9 }}
            animate={ready ? { opacity: [0.9, 0.9, 0] } : undefined}
            transition={{
              duration: SPLIT_DELAY + SPLIT_DUR,
              times: [
                0,
                SPLIT_DELAY / (SPLIT_DELAY + SPLIT_DUR),
                (SPLIT_DELAY + 0.5) / (SPLIT_DELAY + SPLIT_DUR),
              ],
              ease: "easeIn",
            }}
          />
          <Image
            src={PLANE_URL}
            alt=""
            width={653}
            height={720}
            priority
            unoptimized
            className="relative h-52 w-auto drop-shadow-[0_18px_26px_rgba(35,25,45,0.4)] sm:h-64 lg:h-72"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

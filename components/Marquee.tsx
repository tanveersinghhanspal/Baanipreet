"use client";

import { useReducedMotion } from "framer-motion";
import { useState, type ReactNode } from "react";

/**
 * Infinite CSS marquee. Renders the children twice so the loop is seamless.
 * Pauses on hover; disables motion when the user prefers reduced motion.
 */
export function Marquee({
  children,
  reverse = false,
  duration = 34,
  pauseOnHover = true,
  className = "",
}: {
  children: ReactNode;
  reverse?: boolean;
  duration?: number;
  pauseOnHover?: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);

  const anim = reduce
    ? ""
    : reverse
    ? "animate-marquee-reverse"
    : "animate-marquee";

  return (
    <div
      className={`mask-fade-x flex w-full overflow-hidden ${className}`}
      onMouseEnter={() => pauseOnHover && setPaused(true)}
      onMouseLeave={() => pauseOnHover && setPaused(false)}
      style={{ ["--marquee-duration" as string]: `${duration}s` }}
    >
      <div className={`flex shrink-0 ${anim} ${paused ? "paused" : ""}`}>
        {children}
        {children}
      </div>
    </div>
  );
}

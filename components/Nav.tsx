"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { site } from "@/lib/content";
import { InstagramIcon, YoutubeIcon } from "./icons";
import { Magnetic } from "./motion";

const links = [
  { label: "About", href: "#about" },
  { label: "Travel", href: "#travel" },
  { label: "Lifestyle", href: "#lifestyle" },
  { label: "Watch", href: "#watch" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={`shell flex items-center justify-between transition-all duration-500 ${
            scrolled ? "py-3" : "py-5"
          }`}
        >
          <motion.div
            className={`pointer-events-none absolute inset-x-3 top-2 -z-10 rounded-full border transition-all duration-500 ${
              scrolled
                ? "border-line bg-paper/80 shadow-[0_10px_40px_-24px_rgba(33,29,23,0.5)] backdrop-blur-md"
                : "border-transparent bg-transparent"
            }`}
            style={{ bottom: scrolled ? "0.5rem" : "0.75rem" }}
          />

          <a href="#top" className="group flex items-baseline gap-2" data-cursor="hover">
            <span className="font-display text-2xl font-medium tracking-tightest text-ink">
              Baani
            </span>
            <span className="hidden font-script text-xl text-terracotta sm:inline">
              preet
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-ink-2 transition-colors hover:text-terracotta"
                data-cursor="hover"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Baani on Instagram"
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-ink hover:text-paper sm:flex"
              data-cursor="hover"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={site.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Baani on YouTube"
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-ink hover:text-paper sm:flex"
              data-cursor="hover"
            >
              <YoutubeIcon className="h-4 w-4" />
            </a>
            <Magnetic className="hidden md:block">
              <a
                href="#connect"
                className="inline-flex items-center rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-terracotta"
                data-cursor="hover"
              >
                Let’s collab
              </a>
            </Magnetic>

            {/* Mobile toggle */}
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line md:hidden"
            >
              <div className="relative h-3.5 w-5">
                <span
                  className={`absolute left-0 h-[1.5px] w-full bg-ink transition-all duration-300 ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 h-[1.5px] w-full bg-ink transition-all duration-300 ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 h-[1.5px] w-full bg-ink transition-all duration-300 ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-cream/95 backdrop-blur-lg md:hidden"
          >
            <div className="flex h-full flex-col items-center justify-center gap-2">
              {links.concat({ label: "Let’s collab", href: "#connect" }).map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-4xl font-light text-ink"
                >
                  {l.label}
                </motion.a>
              ))}
              <div className="mt-8 flex gap-4">
                <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-11 w-11 items-center justify-center rounded-full border border-line">
                  <InstagramIcon className="h-5 w-5" />
                </a>
                <a href={site.socials.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="flex h-11 w-11 items-center justify-center rounded-full border border-line">
                  <YoutubeIcon className="h-5 w-5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

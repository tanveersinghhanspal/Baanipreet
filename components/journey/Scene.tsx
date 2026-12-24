"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

/**
 * A crisp, contained "postcard" scene: the (portrait) image sits in a framed
 * card sized so it is never upscaled, beside an editorial caption on the warm
 * stage. `ratio` is the image's own aspect ratio (e.g. "736 / 1311").
 */
export function Scene({
  id,
  src,
  alt,
  ratio,
  eyebrow,
  title,
  text,
  side = "left",
  imgMaxW = "max-w-[360px]",
  children,
}: {
  id?: string;
  src: string;
  alt: string;
  ratio: string;
  eyebrow?: string;
  title?: ReactNode;
  text?: string;
  side?: "left" | "right";
  imgMaxW?: string;
  children?: ReactNode;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], reduce ? [1, 1, 1] : [0.92, 1, 1.04]);
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["4%", "-4%"]);
  const imageFirst = side === "left";

  return (
    <section
      ref={ref}
      id={id}
      className="relative flex min-h-[100svh] items-center bg-cream py-[12vh]"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 sm:px-10 lg:grid-cols-2 lg:gap-16">
        {/* image postcard */}
        <motion.div
          style={{ scale }}
          className={`relative mx-auto w-full ${imgMaxW} ${imageFirst ? "" : "lg:order-2"}`}
        >
          <div
            className="relative overflow-hidden rounded-[2rem] border-4 border-paper shadow-[0_40px_80px_-40px_rgba(33,29,23,0.5)]"
            style={{ aspectRatio: ratio }}
          >
            <motion.div style={{ y }} className="absolute inset-0 scale-[1.12]">
              <Image src={src} alt={alt} fill sizes="400px" className="object-cover" />
            </motion.div>
          </div>
        </motion.div>

        {/* caption */}
        <div className={imageFirst ? "" : "lg:order-1 lg:text-right"}>
          {eyebrow && (
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 0.6 }}
              className="eyebrow"
            >
              {eyebrow}
            </motion.p>
          )}
          {title && (
            <motion.h2
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 display-heading text-4xl text-ink sm:text-5xl lg:text-6xl"
            >
              {title}
            </motion.h2>
          )}
          {text && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-5 max-w-md text-base leading-relaxed text-ink-2 lg:mx-0 lg:inline-block lg:text-left sm:text-lg"
            >
              {text}
            </motion.p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}

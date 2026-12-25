import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Ticker } from "@/components/Ticker";
import { About } from "@/components/About";
import { Travel } from "@/components/Travel";
import { Lifestyle } from "@/components/Lifestyle";
import { Videos } from "@/components/Videos";
import { Brands } from "@/components/Brands";
import { Connect } from "@/components/Connect";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Cursor } from "@/components/Cursor";
import { ArrowRight } from "@/components/icons";
import { getLatestVideos } from "@/lib/youtube";

export const metadata: Metadata = {
  title: "Explore",
  alternates: { canonical: "/explore" },
};

export default async function Explore() {
  const latestVideos = await getLatestVideos(3);
  return (
    <>
      <ScrollProgress />
      <Cursor />
      <Nav />

      {/* back to the scroll journey */}
      <Link
        href="/"
        className="fixed bottom-5 left-5 z-[55] inline-flex items-center gap-2 rounded-full border border-line bg-paper/90 px-4 py-2 text-sm font-semibold text-ink shadow-lg backdrop-blur transition-colors hover:bg-ink hover:text-paper"
      >
        <ArrowRight className="h-4 w-4 rotate-180" />
        Back to the journey
      </Link>

      <main>
        <Hero />
        <Ticker />
        <About />
        <Travel />
        <Lifestyle />
        <Videos items={latestVideos} />
        <Brands />
      </main>
      <Connect />
    </>
  );
}

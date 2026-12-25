import type { Metadata } from "next";
import { Journey } from "@/components/journey/Journey";
import { getLatestVideos } from "@/lib/youtube";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function Home() {
  const latest = await getLatestVideos(3);
  return <Journey latest={latest} />;
}

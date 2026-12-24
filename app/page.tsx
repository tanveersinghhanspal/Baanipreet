import { Journey } from "@/components/journey/Journey";
import { getLatestVideos } from "@/lib/youtube";

export default async function Home() {
  const latest = await getLatestVideos(3);
  return <Journey latest={latest} />;
}

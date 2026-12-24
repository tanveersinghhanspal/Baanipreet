import { getStats } from "@/lib/stats";

// Refreshed at most once a minute; open pages check this for new numbers.
export const revalidate = 60;

export async function GET() {
  return Response.json(await getStats());
}

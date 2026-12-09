import { NextResponse, after, connection } from "next/server";
import { getNetworkStats, refreshStaleCounts } from "@/lib/stats";

/** GET /api/stats → { servers, members }: servers signed up and their combined members. */
export async function GET() {
  await connection(); // Always computed at request time, never frozen at build.
  try {
    const stats = await getNetworkStats();
    after(() => refreshStaleCounts().catch((err) => console.error("member count refresh failed", err)));
    return NextResponse.json(stats, {
      headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" },
    });
  } catch (err) {
    console.error("stats failed", err);
    return NextResponse.json({ error: "server" }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { buildSearchIndex } from "@/lib/search";

export const dynamic = "force-static";

export async function GET() {
  const index = await buildSearchIndex();
  return NextResponse.json(
    { index, generatedAt: new Date().toISOString() },
    {
      headers: {
        "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
      },
    }
  );
}

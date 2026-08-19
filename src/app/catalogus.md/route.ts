import { buildCatalogusMd } from "@/lib/llms";

export const dynamic = "force-dynamic";

export function GET() {
  return new Response(buildCatalogusMd(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}

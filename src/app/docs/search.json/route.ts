import { searchEntries } from "@/lib/docs/entries";

export const dynamic = "force-static";

/** Every part of every docs page, made once when the site is built. The search box fetches it when first opened. */
export function GET() {
  return Response.json(searchEntries());
}

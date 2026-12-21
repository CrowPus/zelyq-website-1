/**
 * GET /healthz: the address the servers and the image's HEALTHCHECK ask, as they did for the old
 * site. Same answer as /api/health. Its own route, not a rewrite: a rewrite in next.config sends
 * English pages back through src/proxy.ts and they redirect in a loop.
 */
export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ status: "ok", time: new Date().toISOString() });
}

import { handleMcp } from "@/lib/docs/mcp";

/**
 * https://zelyq.dev/mcp: the docs MCP server, over Streamable HTTP. Each POST carries one JSON-RPC message (or a
 * batch, for older clients) and gets its answer as JSON. Nothing is kept between calls, so there is no session and
 * no event stream. Read-only and public: any site may call it.
 * The pages it reads (src/content/docs) are copied into the server's image (outputFileTracingIncludes, next.config).
 */
export const dynamic = "force-dynamic";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Authorization, Mcp-Protocol-Version, Mcp-Session-Id",
  "Access-Control-Max-Age": "86400",
};

const MAX_BODY = 64 * 1024;

export async function POST(request: Request) {
  const body = await request.text();
  if (body.length > MAX_BODY) return Response.json(error(-32600, "Request too large"), { status: 413, headers: cors });
  let message: unknown;
  try {
    message = JSON.parse(body);
  } catch {
    return Response.json(error(-32700, "Parse error: the body is not JSON"), { status: 400, headers: cors });
  }
  if (Array.isArray(message)) {
    if (!message.length || message.length > 20) return Response.json(error(-32600, "A batch holds 1 to 20 messages"), { status: 400, headers: cors });
    const replies = message.map(handleMcp).filter((r) => r !== null);
    return replies.length ? Response.json(replies, { headers: cors }) : new Response(null, { status: 202, headers: cors });
  }
  const reply = handleMcp(message);
  return reply ? Response.json(reply, { headers: cors }) : new Response(null, { status: 202, headers: cors });
}

/** No event stream to open. A person who opens the address in a browser is shown how to use it. */
export function GET(request: Request) {
  if (request.headers.get("accept")?.includes("text/html")) {
    // A relative address: behind a proxy, request.url can name the inside host.
    return new Response(null, { status: 307, headers: { Location: "/docs/ai-tools#the-docs-mcp-server" } });
  }
  return new Response("This MCP server answers POST requests only.", { status: 405, headers: { ...cors, Allow: "POST, OPTIONS" } });
}

export function DELETE() {
  return new Response(null, { status: 405, headers: { ...cors, Allow: "POST, OPTIONS" } });
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: cors });
}

const error = (code: number, message: string) => ({ jsonrpc: "2.0", id: null, error: { code, message } });

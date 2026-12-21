/**
 * GET /legal-source/imprint (also privacy, terms, withdrawal…): a legal text as Zelyq Accounts
 * publishes it. Accounts has them in English and German; other languages get English.
 */
import { langParam, passThrough } from "@/lib/accounts-source";

export async function GET(request: Request, { params }: RouteContext<"/legal-source/[text]">) {
  const { text } = await params;
  if (!/^[a-z][a-z-]{1,40}$/.test(text)) return new Response("Not found", { status: 404 });
  return passThrough(`/legal/${text}${langParam(request) === "de" ? "?lang=de" : ""}`);
}

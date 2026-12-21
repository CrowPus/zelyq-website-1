/** GET /plans-source?lang=de: the plans and prices from Zelyq Accounts, as data. */
import { langParam, passThrough } from "@/lib/accounts-source";

export function GET(request: Request) {
  return passThrough(`/public/plans?lang=${langParam(request)}`);
}

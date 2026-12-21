/** GET /faq-source?lang=de: the questions and answers from Zelyq Accounts, as data. */
import { langParam, passThrough } from "@/lib/accounts-source";

export function GET(request: Request) {
  return passThrough(`/public/faq?lang=${langParam(request)}`);
}

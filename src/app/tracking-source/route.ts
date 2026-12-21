/**
 * GET /tracking-source: which ad-measuring tools run on the website, and their ids, as switched on in
 * the admin (Zelyq → Website). With none ({"tools":{}}), nothing runs and no consent is asked.
 */
import { passThrough } from "@/lib/accounts-source";

export function GET() {
  return passThrough("/public/website-tracking");
}

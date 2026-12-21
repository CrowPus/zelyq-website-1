import { notFound } from "next/navigation";

/** Any address that isn't a page shows the translated "not found" page. */
export default function CatchAll() {
  notFound();
}

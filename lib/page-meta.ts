import type { Metadata } from "next";

/** A page's title and description, for the browser tab and for shared links. */
export function pageMeta(title: string, description: string): Metadata {
  return { title, description, openGraph: { title: `${title}, Cape Coral City FC`, description, siteName: "Cape Coral City FC, website concept", type: "website", locale: "en_US" } };
}

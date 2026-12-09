import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";
import { nodes } from "@/lib/public-content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    ...nodes.map(({ id }) => ({ url: `${SITE_URL}/case-studies/${id}` })),
  ];
}

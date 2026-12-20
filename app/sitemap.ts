import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Add every public page here.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url }];
}

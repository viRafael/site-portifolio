import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${site.url}/pt`,
      lastModified: new Date(),
      alternates: { languages: { "pt-BR": `${site.url}/pt`, en: `${site.url}/en` } },
    },
    {
      url: `${site.url}/en`,
      lastModified: new Date(),
      alternates: { languages: { "pt-BR": `${site.url}/pt`, en: `${site.url}/en` } },
    },
  ];
}

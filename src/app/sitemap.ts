import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { siteUrl } from "@/lib/site";

const pages = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/reserve", changeFrequency: "monthly", priority: 0.9 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(({ path, changeFrequency, priority }) => {
    const languages = Object.fromEntries(
      routing.locales.map((locale) => [
        locale,
        `${siteUrl}/${locale}${path}`,
      ]),
    );

    return routing.locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      changeFrequency,
      priority,
      alternates: {
        languages: {
          ...languages,
          "x-default": `${siteUrl}/en${path}`,
        },
      },
    }));
  });
}

import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { openGraphLocale, siteName } from "@/lib/site";

const pages = {
  home: { path: "", namespace: "metadata" },
  about: { path: "/about", namespace: "metadata.about" },
  reserve: { path: "/reserve", namespace: "metadata.reserve" },
} as const;

export type PageKey = keyof typeof pages;

export async function createPageMetadata(
  locale: string,
  page: PageKey,
): Promise<Metadata> {
  const { path, namespace } = pages[page];
  const t = await getTranslations({ locale, namespace });
  const title = t("title");
  const description = t("description");
  const canonical = `/${locale}${path}`;
  const languageAlternates = Object.fromEntries(
    routing.locales.map((code) => [code, `/${code}${path}`]),
  );

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        ...languageAlternates,
        "x-default": `/en${path}`,
      },
    },
    openGraph: {
      type: "website",
      siteName,
      locale: openGraphLocale[locale] ?? locale,
      alternateLocale: routing.locales
        .filter((code) => code !== locale)
        .map((code) => openGraphLocale[code] ?? code),
      url: canonical,
      title,
      description,
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: title,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: "/og.png", alt: title }],
    },
  };
}

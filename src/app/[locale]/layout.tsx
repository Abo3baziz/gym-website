import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import {
  Anek_Tamil,
  Geist,
  Geist_Mono,
  IBM_Plex_Sans_Arabic,
  Instrument_Sans,
  Lalezar,
} from "next/font/google";
import LoadingScreen from "@/components/layout/LoadingScreen";
import { routing } from "@/i18n/routing";
import { siteName, siteUrl } from "@/lib/site";
import "../globals.css";

const anekTamil = Anek_Tamil({
  variable: "--font-anek-tamil",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const lalezar = Lalezar({
  variable: "--font-lalezar",
  subsets: ["arabic", "latin"],
  weight: "400",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
});

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export const viewport: Viewport = {
  themeColor: "#E9ECFF",
  colorScheme: "light",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: Omit<LocaleLayoutProps, "children">): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    metadataBase: new URL(siteUrl),
    applicationName: siteName,
    title: t("title"),
    description: t("description"),
    formatDetection: {
      telephone: false,
      email: false,
      address: false,
    },
    icons: {
      icon: [
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/favicon.ico", sizes: "any" },
      ],
      apple: [
        { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      ],
      shortcut: ["/favicon.ico"],
    },
    manifest: "/manifest.webmanifest",
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const tA11y = await getTranslations({ locale, namespace: "a11y" });

  const fontVariables = [
    anekTamil.variable,
    geist.variable,
    geistMono.variable,
    instrumentSans.variable,
    lalezar.variable,
    plexArabic.variable,
  ].join(" ");

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={`${fontVariables} ${locale === "ar" ? "locale-arabic" : "locale-latin"}`}
    >
      <body className="antialiased">
        <a
          href="#main-content"
          className="fixed start-4 top-4 z-[100] -translate-y-[200%] rounded-[7.25px] bg-ink px-[17px] py-[12px] font-mono text-[15px] uppercase leading-[1.1] tracking-[-0.15px] text-paper focus:translate-y-0"
        >
          {tA11y("skipToContent")}
        </a>
        <noscript>
          <style>{`.reveal { opacity: 1 !important; transform: none !important; } .loading-screen { display: none !important; }`}</style>
        </noscript>
        <LoadingScreen label={tA11y("loading")} />
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}

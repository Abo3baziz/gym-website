import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Footer from "@/components/layout/Footer";
import MobileNav from "@/components/layout/MobileNav";
import Nav from "@/components/layout/Nav";
import CallToActionSection from "@/components/sections/CallToActionSection";
import CommunityHeadlineSection from "@/components/sections/CommunityHeadlineSection";
import DiscoverSection from "@/components/sections/DiscoverSection";
import GuidedBySection from "@/components/sections/GuidedBySection";
import HeroHeadlineSection from "@/components/sections/HeroHeadlineSection";
import HeroSection from "@/components/sections/HeroSection";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    description: t("description"),
  };
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Nav />
      <MobileNav />
      <main>
        <HeroSection />
        <HeroHeadlineSection />
        <GuidedBySection />
        <CommunityHeadlineSection />
        <DiscoverSection />
        <CallToActionSection />
      </main>
      <Footer />
    </>
  );
}

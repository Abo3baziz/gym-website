import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import Footer from "@/components/layout/Footer";
import MobileNav from "@/components/layout/MobileNav";
import Nav from "@/components/layout/Nav";
import CallToActionSection from "@/components/sections/CallToActionSection";
import ReserveClassesSection from "@/components/sections/ReserveClassesSection";
import ReserveHeadlineSection from "@/components/sections/ReserveHeadlineSection";
import { createPageMetadata } from "@/lib/metadata";

type ReservePageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: ReservePageProps): Promise<Metadata> {
  const { locale } = await params;

  return createPageMetadata(locale, "reserve");
}

export default async function ReservePage({ params }: ReservePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Nav />
      <MobileNav />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <ReserveHeadlineSection />
        {/* Card buttons stay inert (`href="#"`) until the booking flow is decided. */}
        <ReserveClassesSection />
        <CallToActionSection
          contentNamespace="reserve.cta"
          mobileHeight="tall"
        />
      </main>
      <Footer />
    </>
  );
}

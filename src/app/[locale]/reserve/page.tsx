import { setRequestLocale } from "next-intl/server";
import Footer from "@/components/layout/Footer";
import MobileNav from "@/components/layout/MobileNav";
import Nav from "@/components/layout/Nav";
import CallToActionSection from "@/components/sections/CallToActionSection";
import ReserveClassesSection from "@/components/sections/ReserveClassesSection";
import ReserveHeadlineSection from "@/components/sections/ReserveHeadlineSection";

type ReservePageProps = {
  params: Promise<{ locale: string }>;
};

export default async function ReservePage({ params }: ReservePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Nav />
      <MobileNav />
      <main>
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

import { setRequestLocale } from "next-intl/server";
import Footer from "@/components/layout/Footer";
import MobileNav from "@/components/layout/MobileNav";
import Nav from "@/components/layout/Nav";
import AboutHeadlineSection from "@/components/sections/AboutHeadlineSection";
import AboutOpenGymSection from "@/components/sections/AboutOpenGymSection";
import AboutReconnectSection from "@/components/sections/AboutReconnectSection";
import AboutVisionSection from "@/components/sections/AboutVisionSection";
import CallToActionSection from "@/components/sections/CallToActionSection";

type AboutPageProps = {
  params: Promise<{ locale: string }>;
};

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Nav />
      <MobileNav />
      <main>
        <AboutHeadlineSection />
        <AboutVisionSection />
        <AboutOpenGymSection />
        <AboutReconnectSection />
        <CallToActionSection band="surface" buttonVariant="primary" />
      </main>
      <Footer />
    </>
  );
}

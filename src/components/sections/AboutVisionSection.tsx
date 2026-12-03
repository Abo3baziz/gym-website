import { useTranslations } from "next-intl";
import Heading from "@/components/ui/Heading";
import AboutSplitSection from "@/components/sections/AboutSplitSection";

export default function AboutVisionSection() {
  const t = useTranslations("about.vision");
  const tAlt = useTranslations("imageAlt");

  return (
    <AboutSplitSection
      imageSide="right"
      panelBackground="accent"
      imageSrc="/images/about-header.png"
      imageAlt={tAlt("aboutHeader")}
      imageSizes="(min-width: 1280px) 427px, (min-width: 768px) 50vw, 100vw"
      imageAspectClass="aspect-[427/480]"
    >
      <Heading level={5} as="p">
        {t("eyebrow")}
      </Heading>
      <Heading level={2}>{t("title")}</Heading>
      <p className="font-body text-[17px] leading-[1.31] tracking-[0.17px] text-ink">
        {t("paragraph")}
      </p>
    </AboutSplitSection>
  );
}

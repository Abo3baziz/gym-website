import { useTranslations } from "next-intl";
import Heading from "@/components/ui/Heading";
import AboutSplitSection from "@/components/sections/AboutSplitSection";

export default function AboutOpenGymSection() {
  const t = useTranslations("about.openGym");
  const tAlt = useTranslations("imageAlt");

  return (
    <AboutSplitSection
      imageSide="left"
      panelBackground="surface"
      imageSrc="/images/about-open-gym.png"
      imageAlt={tAlt("aboutOpenGym")}
      imageSizes="(min-width: 1280px) 853px, (min-width: 768px) 50vw, 100vw"
      imageAspectClass="aspect-[853/480]"
    >
      <Heading level={2} className="xl:max-w-[360px]">
        {t("title")}
      </Heading>
      <p className="font-body text-[17px] leading-[1.31] tracking-[0.17px] text-ink">
        {t("paragraph")}
      </p>
    </AboutSplitSection>
  );
}

import { useTranslations } from "next-intl";
import Heading from "@/components/ui/Heading";

export default function ReserveHeadlineSection() {
  const t = useTranslations("reserve");

  return (
    <section className="bg-paper">
      <div className="@container mx-auto w-full max-w-[1280px] px-5 pb-9 pt-9 md:pb-5 md:pt-24 xl:pt-[101px]">
        <Heading level={1} className="intro [--intro-delay:120ms]">
          {t("title")}
        </Heading>
      </div>
    </section>
  );
}

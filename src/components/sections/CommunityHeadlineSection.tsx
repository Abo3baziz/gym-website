import { useTranslations } from "next-intl";
import Heading from "@/components/ui/Heading";
import Reveal from "@/components/ui/Reveal";

export default function CommunityHeadlineSection() {
  const t = useTranslations("home");

  return (
    <section className="bg-paper">
      <div className="@container mx-auto w-full max-w-[1280px] px-5 pb-0 pt-2.5">
        <Reveal>
          <Heading level={1} as="h2">
            {t("community")}
          </Heading>
        </Reveal>
      </div>
    </section>
  );
}

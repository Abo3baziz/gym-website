import Image from "next/image";
import { useTranslations } from "next-intl";
import Heading from "@/components/ui/Heading";
import Reveal from "@/components/ui/Reveal";

const bodyTextClasses =
  "font-body text-[19px] leading-[1.31] tracking-[-0.57px] text-ink";

export default function GuidedBySection() {
  const t = useTranslations("home.guidedBy");

  return (
    <section className="bg-ink">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col md:grid md:min-h-[37.5vw] md:grid-cols-3 xl:h-[480px] xl:min-h-[480px]">
        <Reveal className="order-2 md:order-none">
          <article className="flex h-full flex-col gap-5 bg-surface p-5 xl:ps-[66px]">
            <Heading level={2}>{t("title")}</Heading>
            <p className={bodyTextClasses}>{t("paragraph")}</p>
          </article>
        </Reveal>
        <Reveal className="order-3 md:order-none" delay={90}>
          <article className="flex h-full flex-col gap-5 bg-surface p-5 xl:ps-[66px]">
            <Heading level={2}>{t("dynamicTitle")}</Heading>
            <p className={bodyTextClasses}>{t("dynamicParagraph")}</p>
          </article>
        </Reveal>
        <Reveal
          className="relative order-1 h-[479px] w-full overflow-hidden md:order-none md:h-auto"
          delay={180}
          direction="none"
        >
          <Image
            src="/images/guided-by.png"
            alt={t("imageAlt")}
            fill
            sizes="(min-width: 1280px) 427px, (min-width: 768px) 33vw, 100vw"
            className="object-cover"
          />
        </Reveal>
      </div>
    </section>
  );
}

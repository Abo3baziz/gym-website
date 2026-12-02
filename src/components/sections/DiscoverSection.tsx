import Image from "next/image";
import { useTranslations } from "next-intl";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import Reveal from "@/components/ui/Reveal";

type DiscoverFeature = {
  title: string;
  paragraph: string;
};

export default function DiscoverSection() {
  const t = useTranslations("home.discover");
  const features = t.raw("features") as DiscoverFeature[];

  return (
    <section className="bg-surface">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col md:grid md:min-h-[545px] md:grid-cols-2 xl:h-[600px] xl:grid-cols-[426fr_854fr]">
        <Reveal
          className="relative order-first h-[225px] w-full overflow-hidden md:h-auto xl:order-last"
          delay={80}
          direction="none"
        >
          <Image
            src="/images/discover.png"
            alt={t("imageAlt")}
            fill
            sizes="(min-width: 1280px) 854px, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </Reveal>
        <div className="order-last flex flex-col justify-center gap-8 px-5 py-8 md:order-none xl:order-first xl:py-10">
          <Reveal>
            <Heading level={2}>{t("title")}</Heading>
          </Reveal>
          <div className="flex flex-col gap-6">
            {features.map((feature, index) => (
              <Reveal key={feature.title} delay={80 + index * 80}>
                <div className="flex flex-col gap-[6px]">
                  <Heading level={4} as="h3">
                    {feature.title}
                  </Heading>
                  <p className="font-body text-[17px] leading-[1.31] tracking-[0.17px] text-ink">
                    {feature.paragraph}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={280}>
            <Button href="/reserve" variant="secondary">
              {t("link")}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

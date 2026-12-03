import Image from "next/image";
import { useTranslations } from "next-intl";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";

export default function HeroSection() {
  const t = useTranslations("home.hero");

  return (
    <section className="bg-surface">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col md:min-h-[37.5vw] md:flex-row xl:h-[480px] xl:min-h-[480px]">
        <div className="relative h-[225px] w-full shrink-0 overflow-hidden md:h-auto md:w-[66.71875%]">
          <Image
            src="/images/hero.png"
            alt={t("imageAlt")}
            fill
            priority
            sizes="(min-width: 1280px) 854px, (min-width: 768px) 67vw, 100vw"
            className="intro-image object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col gap-5 bg-surface p-5 xl:ps-[66px]">
          <Heading
            level={2}
            as="p"
            className="intro [--intro-delay:120ms]"
          >
            {t("eyebrow")}
          </Heading>
          <div className="flex flex-col gap-5">
            <p className="intro [--intro-delay:220ms] font-body text-[19px] leading-[1.31] tracking-[-0.57px] text-ink">
              {t("paragraph")}
            </p>
            <div className="intro [--intro-delay:320ms]">
              <Button href="/about" variant="secondary">
                {t("link")}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import type { ComponentProps } from "react";
import { useTranslations } from "next-intl";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import Reveal from "@/components/ui/Reveal";

type CallToActionBand = "accent" | "surface";
type ButtonVariant = NonNullable<ComponentProps<typeof Button>["variant"]>;

type CallToActionSectionProps = {
  band?: CallToActionBand;
  buttonVariant?: ButtonVariant;
};

const bandClasses: Record<CallToActionBand, string> = {
  accent: "bg-accent",
  surface: "bg-surface",
};

export default function CallToActionSection({
  band = "accent",
  buttonVariant = "secondary",
}: CallToActionSectionProps) {
  const t = useTranslations("home.cta");
  const tNav = useTranslations("nav");

  return (
    <section className={bandClasses[band]}>
      <div className="mx-auto flex min-h-[511px] w-full max-w-[1280px] items-center justify-center px-5 py-12 md:min-h-[480px] xl:h-[480px] xl:min-h-[480px] xl:py-0">
        <Reveal className="flex w-full max-w-[335px] flex-col items-center gap-[18px] text-center md:max-w-[660px] xl:max-w-[780px]">
          <p className="font-body text-[17px] leading-[1.31] tracking-[0.17px] text-ink">
            {t("eyebrow")}
          </p>
          <Heading level={3} as="h2" className="text-center">
            {t("title")}
          </Heading>
          <Button href="/reserve" variant={buttonVariant}>
            {tNav("reserve")}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

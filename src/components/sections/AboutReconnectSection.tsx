import Image from "next/image";
import { useTranslations } from "next-intl";
import Heading from "@/components/ui/Heading";
import Reveal from "@/components/ui/Reveal";

export default function AboutReconnectSection() {
  const t = useTranslations("about.reconnect");
  const tAlt = useTranslations("imageAlt");

  return (
    <section className="relative h-[480px] w-full overflow-hidden md:h-[375px] xl:h-[480px]">
      <Reveal className="absolute inset-0" direction="none">
        <Image
          src="/images/about-reconnect.png"
          alt={tAlt("aboutReconnect")}
          fill
          sizes="100vw"
          className="object-cover"
        />
      </Reveal>
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1280px] items-center p-5">
        <Reveal className="w-full" delay={80}>
          <Heading level={2} as="h2" className="text-paper">
            {t("title")}
          </Heading>
        </Reveal>
      </div>
    </section>
  );
}

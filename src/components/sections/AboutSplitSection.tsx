import type { ReactNode } from "react";
import Image from "next/image";
import Reveal from "@/components/ui/Reveal";

type PanelBackground = "surface" | "accent";

type AboutSplitSectionProps = {
  imageSide: "left" | "right";
  panelBackground: PanelBackground;
  imageSrc: string;
  imageAlt: string;
  imageSizes: string;
  imageAspectClass: string;
  children: ReactNode;
};

const panelClasses: Record<PanelBackground, string> = {
  surface: "bg-surface",
  accent: "bg-accent",
};

export default function AboutSplitSection({
  imageSide,
  panelBackground,
  imageSrc,
  imageAlt,
  imageSizes,
  imageAspectClass,
  children,
}: AboutSplitSectionProps) {
  const imageFirst = imageSide === "left";

  return (
    <section className="bg-surface">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col md:grid md:min-h-[375px] md:grid-cols-2 xl:h-[480px] xl:grid-cols-[853fr_427fr]">
        <div
          className={`${panelClasses[panelBackground]} p-[30px_20px] ${
            imageFirst ? "md:order-last" : ""
          }`}
        >
          <Reveal className="flex flex-col gap-5">{children}</Reveal>
        </div>
        <Reveal
          className={`relative w-full overflow-hidden ${imageAspectClass} md:aspect-auto md:h-auto ${
            imageFirst ? "md:order-first" : ""
          }`}
          delay={80}
          direction="none"
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes={imageSizes}
            className="object-cover"
          />
        </Reveal>
      </div>
    </section>
  );
}

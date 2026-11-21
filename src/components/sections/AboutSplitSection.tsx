import type { ReactNode } from "react";
import Image from "next/image";
import Reveal from "@/components/ui/Reveal";

type AboutSplitSectionProps = {
  imageSide: "left" | "right";
  imageSrc: string;
  imageAlt: string;
  imageSizes: string;
  imageAspectClass: string;
  children: ReactNode;
};

export default function AboutSplitSection({
  imageSide,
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
          className={`bg-surface p-[30px_20px] ${
            imageFirst ? "md:order-last" : ""
          }`}
        >
          <Reveal className="flex flex-col gap-5">{children}</Reveal>
        </div>
        <div
          className={`relative w-full ${imageAspectClass} md:aspect-auto md:h-auto ${
            imageFirst ? "md:order-first" : ""
          }`}
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes={imageSizes}
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

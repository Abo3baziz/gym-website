import { useTranslations } from "next-intl";
import Button from "@/components/ui/Button";
import type { ClassInfo } from "@/data/classes";

type ClassCardProps = {
  classInfo: ClassInfo;
};

const bodyTextClasses =
  "font-body text-[19px] leading-[1.31] tracking-[-0.57px] text-ink";

export default function ClassCard({ classInfo }: ClassCardProps) {
  const t = useTranslations("nav");

  return (
    <article className="flex h-full flex-col bg-surface p-[30px]">
      <h3 className="font-heading text-[clamp(2rem,2.5vw_+_0.8125rem,2.8125rem)] font-bold uppercase leading-[0.91] tracking-[-0.03em] text-ink">
        {classInfo.title}
      </h3>
      <div className="mt-[25px] flex flex-col gap-[25px]">
        <p className={bodyTextClasses}>{classInfo.weekdays}</p>
        <p className={bodyTextClasses}>{classInfo.weekends}</p>
        <p className={bodyTextClasses}>{classInfo.description}</p>
      </div>
      <div className="mt-auto pt-[30px]">
        <Button href="#" variant="primary">
          {t("reserve")}
        </Button>
      </div>
    </article>
  );
}

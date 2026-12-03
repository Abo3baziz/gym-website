import { useMessages } from "next-intl";
import ClassCard from "@/components/ui/ClassCard";
import Reveal from "@/components/ui/Reveal";
import type { ClassInfo } from "@/data/classes";

export default function ReserveClassesSection() {
  const messages = useMessages();
  const classes = messages.classes as unknown as ClassInfo[];

  return (
    <section className="bg-paper">
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 bg-surface md:min-h-[481px] md:grid-cols-3 xl:h-[481px]">
        {classes.map((classInfo, index) => (
          <Reveal
            key={classInfo.slug}
            className="h-full min-h-[420px] md:min-h-0"
            delay={index * 80}
          >
            <ClassCard classInfo={classInfo} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

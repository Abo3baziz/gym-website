import type { ReactNode } from "react";

type HeadingLevel = 1 | 2 | 3 | 4 | 5;
type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "p";

type HeadingProps = {
  level: HeadingLevel;
  as?: HeadingTag;
  className?: string;
  children: ReactNode;
};

// Fluid display sizes: each level scales from its mobile size at 375px to the
// Penpot size at 1280px. H1 is explicitly fluid because the tablet/mobile
// boards keep 116px headlines that overflow their frames. H1 uses container
// units so the 116px cap is tied to the content box, not the viewport (a
// scrollbar would otherwise force the tight desktop headline onto two lines).
const levelClasses: Record<HeadingLevel, string> = {
  1: "text-[clamp(2.75rem,7.956cqi_+_1.084rem,7.25rem)] font-extrabold leading-[1.1] tracking-[-0.05em]",
  2: "text-[clamp(2rem,1.437vw_+_1.663rem,2.8125rem)] font-bold leading-[0.91] tracking-[-0.03em]",
  3: "text-[clamp(2.5rem,1.879vw_+_2.06rem,3.5625rem)] font-bold leading-none tracking-[-0.05em]",
  4: "text-[clamp(1.375rem,0.332vw_+_1.297rem,1.5625rem)] font-bold leading-[0.91] tracking-[-0.03em]",
  5: "text-[clamp(1.25rem,0.221vw_+_1.198rem,1.375rem)] font-bold leading-[1.31] tracking-[-0.03em]",
};

export default function Heading({
  level,
  as,
  className,
  children,
}: HeadingProps) {
  const Tag = as ?? (`h${level}` as const);

  return (
    <Tag
      className={`font-heading uppercase text-ink ${levelClasses[level]} ${className ?? ""}`}
    >
      {children}
    </Tag>
  );
}

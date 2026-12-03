import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";

type ButtonVariant = "primary" | "secondary" | "dark";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: ButtonVariant;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-accent text-ink focus-visible:outline-ink",
  secondary:
    "border border-ink/15 bg-surface text-ink focus-visible:outline-ink",
  dark: "bg-ink text-paper focus-visible:outline-paper",
};

function ArrowIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="shrink-0 button-arrow"
    >
      <line x1="2.75" y1="8" x2="13.25" y2="8" />
      <path d="M8.5 3.25 L13.25 8 L8.5 12.75" />
    </svg>
  );
}

export default function Button({
  children,
  href = "#",
  variant = "primary",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex h-[41px] items-center justify-center gap-2 whitespace-nowrap rounded-[7.25px] px-[17px] py-[12px] font-mono text-[15px] uppercase leading-[1.1] tracking-[-0.15px] transition-[opacity,transform] duration-200 ease-out hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 ${variantClasses[variant]}`}
    >
      <span>{children}</span>
      <ArrowIcon />
    </Link>
  );
}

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
  secondary: "bg-surface text-ink focus-visible:outline-ink",
  dark: "bg-ink text-paper focus-visible:outline-paper",
};

export default function Button({
  children,
  href = "#",
  variant = "primary",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex h-[41px] items-center justify-center rounded-[7.25px] px-[17px] py-[12px] font-mono text-[15px] uppercase leading-[1.1] tracking-[-0.15px] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 ${variantClasses[variant]}`}
    >
      {children}
    </Link>
  );
}

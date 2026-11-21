"use client";

import { Fragment } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

const localeOptions = [
  { code: "en", label: "EN" },
  { code: "ar", label: "AR" },
] as const;

type LocaleSwitcherProps = {
  className?: string;
  onNavigate?: () => void;
};

export default function LocaleSwitcher({
  className,
  onNavigate,
}: LocaleSwitcherProps) {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("a11y");

  return (
    <div
      role="group"
      aria-label={t("languageSwitcher")}
      className={`flex items-center gap-2 font-mono text-[15px] uppercase leading-[1.1] tracking-[-0.15px] text-ink ${className ?? ""}`}
    >
      {localeOptions.map((option, index) => (
        <Fragment key={option.code}>
          {index > 0 ? (
            <span aria-hidden="true" className="opacity-40">
              /
            </span>
          ) : null}
          <Link
            href={pathname}
            locale={option.code}
            onClick={onNavigate}
            aria-current={option.code === locale ? "true" : undefined}
            className={`transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              option.code === locale ? "" : "opacity-50"
            }`}
          >
            {option.label}
          </Link>
        </Fragment>
      ))}
    </div>
  );
}

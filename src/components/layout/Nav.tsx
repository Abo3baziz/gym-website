import { useTranslations } from "next-intl";
import LocaleSwitcher from "@/components/layout/LocaleSwitcher";
import Button from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";

const navLinks = [
  { labelKey: "home", href: "/" },
  { labelKey: "about", href: "/about" },
] as const;

function LogoMark() {
  return (
    <svg
      width="43.41"
      height="25.78"
      viewBox="5208 127 43.41 25.78"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        fillRule="nonzero"
        fill="#000000"
        d="M5251.41,139.89C5251.41,147.01 5245.64,152.78 5238.52,152.78C5231.4,152.78 5225.63,147.01 5225.63,139.89C5225.63,132.77 5231.4,127 5238.52,127C5245.64,127 5251.41,132.77 5251.41,139.89ZM5214.79,139.887C5214.79,133.892 5219.649,129.032 5225.644,129.032L5225.644,150.742C5219.649,150.742 5214.79,145.882 5214.79,139.887ZM5208,139.886C5208,136.139 5211.037,133.102 5214.784,133.102L5214.784,146.670C5211.037,146.670 5208,143.633 5208,139.886Z"
      />
    </svg>
  );
}

export default function Nav() {
  const t = useTranslations("nav");
  const tA11y = useTranslations("a11y");

  return (
    <header className="hidden w-full bg-surface px-5 md:block">
      <nav
        aria-label={tA11y("mainNav")}
        className="mx-auto flex h-[81px] w-full max-w-[1240px] items-center justify-between"
      >
        <Link href="/" dir="ltr" className="flex items-center gap-3 text-ink">
          <LogoMark />
          <span className="font-logo text-[20px] font-bold">PrimalTraining</span>
        </Link>
        <div className="flex items-center gap-[60px]">
          <LocaleSwitcher />
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-mono text-[15px] uppercase leading-[1.1] tracking-[-0.15px] text-ink transition-opacity hover:opacity-70"
            >
              {t(link.labelKey)}
            </Link>
          ))}
          <Button href="/reserve" variant="primary">
            {t("reserve")}
          </Button>
        </div>
      </nav>
    </header>
  );
}

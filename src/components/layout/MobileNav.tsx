"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import LocaleSwitcher from "@/components/layout/LocaleSwitcher";
import { Link } from "@/i18n/navigation";

const navLinks = [
  { labelKey: "home", href: "/" },
  { labelKey: "about", href: "/about" },
  { labelKey: "reserveLong", href: "/reserve" },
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

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const t = useTranslations("nav");
  const tA11y = useTranslations("a11y");

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setOpen(false);
      }
    };

    desktopQuery.addEventListener("change", closeOnDesktop);

    return () => {
      desktopQuery.removeEventListener("change", closeOnDesktop);
    };
  }, []);

  return (
    <header className="w-full bg-surface px-5 md:hidden">
      <div className="flex h-[81px] items-center justify-between">
        <Link href="/" dir="ltr" className="flex items-center gap-3 text-ink">
          <LogoMark />
          <span className="font-logo text-[20px] font-bold">PrimalTraining</span>
        </Link>
        <button
          ref={triggerRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav-menu"
          aria-label={open ? tA11y("closeMenu") : tA11y("openMenu")}
          onClick={() => setOpen((current) => !current)}
          className="flex h-[32px] w-[32px] items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <svg
            width="32"
            height="32"
            viewBox="7715 120 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className={`transition-transform duration-300 ${open ? "rotate-45" : ""}`}
          >
            <path d="M7731,122L7731,150" stroke="#000000" strokeWidth="1.5" />
            <path d="M7717,136L7745,136" stroke="#000000" strokeWidth="1.5" />
          </svg>
        </button>
      </div>
      <div
        id="mobile-nav-menu"
        data-open={open}
        aria-hidden={!open}
        inert={!open}
        className="mobile-menu"
      >
        <div className="mobile-menu-inner">
          <div className="pb-8 pt-2">
            <nav aria-label={tA11y("mobileNav")}>
              <ul className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="link-underline font-mono text-[30px] uppercase leading-[1.1] text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      {t(link.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <LocaleSwitcher className="mt-8" onNavigate={() => setOpen(false)} />
          </div>
        </div>
      </div>
    </header>
  );
}

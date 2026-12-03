import { useTranslations } from "next-intl";
import Reveal from "@/components/ui/Reveal";
import { contact } from "@/data/contact";
import { openingHours } from "@/data/hours";
import { socials } from "@/data/socials";

function FooterMark() {
  return (
    <svg
      width="229.31"
      height="136.17"
      viewBox="5204 2554 229.31 136.17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        fillRule="nonzero"
        fill="#000000"
        d="M5433.313,2622.086C5433.313,2659.690 5402.830,2690.173 5365.227,2690.173C5327.624,2690.173 5297.141,2659.690 5297.141,2622.086C5297.141,2584.483 5327.624,2554 5365.227,2554C5402.830,2554 5433.313,2584.483 5433.313,2622.086ZM5239.867,2622.070C5239.867,2590.405 5265.538,2564.734 5297.203,2564.734L5297.203,2679.406C5265.538,2679.406 5239.867,2653.736 5239.867,2622.070ZM5204,2622.065C5204,2602.274 5220.044,2586.231 5239.835,2586.231L5239.835,2657.900C5220.044,2657.900 5204,2641.857 5204,2622.065Z"
      />
    </svg>
  );
}

const detailTextClasses =
  "font-body text-[14px] font-bold leading-[1.31] tracking-[0.14px] text-ink";

const sectionHeadingClasses =
  "font-heading text-[22px] font-bold uppercase leading-[1.31] tracking-[-0.66px] text-ink";

export default function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="w-full bg-surface px-5 pb-[50px] pt-[27px]">
      <div className="mx-auto w-full max-w-[1240px]">
        <Reveal>
          <div
            dir="ltr"
            className="flex flex-col items-start gap-6 md:flex-row md:items-center"
          >
            <FooterMark />
            <span className="font-logo text-[clamp(1.875rem,5.007vw_+_0.874rem,3.276875rem)] font-bold leading-none tracking-[-0.05em] text-ink">
              PrimalTraining
            </span>
          </div>
        </Reveal>

        <Reveal
          className="mt-16 grid grid-cols-1 gap-10 md:mt-[169px] md:grid-cols-3"
          delay={80}
        >
          <section>
            <h2 className={sectionHeadingClasses}>{t("contact")}</h2>
            <ul className="mt-[25px] space-y-1">
              <li className={detailTextClasses}>
                {t("phone")} {contact.phone}
              </li>
              <li className={detailTextClasses}>
                {t("email")} {contact.email}
              </li>
            </ul>
          </section>

          <section>
            <h2 className={sectionHeadingClasses}>{t("hours")}</h2>
            <ul className="mt-[25px] space-y-1">
              {openingHours.map((row) => (
                <li key={row.labelKey} className={detailTextClasses}>
                  {t(row.labelKey)} {row.time}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className={sectionHeadingClasses}>{t("social")}</h2>
            <ul className="mt-[25px] space-y-1">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    rel="noopener"
                    className={`${detailTextClasses} link-underline`}
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      </div>
    </footer>
  );
}

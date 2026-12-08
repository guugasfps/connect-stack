import { useTranslations } from "next-intl";
import { Logo } from "@/components/brand/Logo";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { LocaleSwitcher } from "@/components/ui/LocaleSwitcher";

export function Header() {
  const t = useTranslations("nav");
  const hero = useTranslations("hero");
  const footer = useTranslations("footer");

  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 md:px-8">
        <Logo />
        <nav className="hidden items-center gap-5 text-sm text-mist lg:flex">
          <a href="#values" className="hover:text-signal transition">
            {t("values")}
          </a>
          <a href="#how" className="hover:text-signal transition">
            {t("how")}
          </a>
          <a href="#method" className="hover:text-signal transition">
            {t("method")}
          </a>
          <a href="#packages" className="hover:text-signal transition">
            {t("packages")}
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <LocaleSwitcher label={footer("localeLabel")} />
          </div>
          <WhatsAppButton
            message={hero("ctaMessage")}
            label={t("cta")}
            className="!px-3 !py-2 text-xs sm:!px-4"
          />
        </div>
      </div>
    </header>
  );
}

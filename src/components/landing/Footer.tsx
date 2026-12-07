import { useTranslations } from "next-intl";
import { WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/whatsapp";
import { LocaleSwitcher } from "@/components/ui/LocaleSwitcher";

export function Footer() {
  const t = useTranslations("footer");
  const hero = useTranslations("hero");

  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="font-display text-sm font-bold tracking-[0.14em] text-paper uppercase">
            {t("rights")}
          </p>
          <p className="mt-1 text-sm text-fog">{t("tagline")}</p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
          <a
            href={whatsappUrl(hero("ctaMessage"))}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-mist transition hover:text-accent"
          >
            {t("contact")}: {WHATSAPP_DISPLAY}
          </a>
          <LocaleSwitcher label={t("localeLabel")} />
        </div>
      </div>
    </footer>
  );
}

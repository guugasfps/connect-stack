import { useTranslations } from "next-intl";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function FinalCTA() {
  const t = useTranslations("finalCta");

  return (
    <section id="cta" className="relative border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-paper md:text-5xl">
          {t("title")}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-mist">
          {t("body")}
        </p>
        <div className="mt-8 flex justify-center">
          <WhatsAppButton message={t("ctaMessage")} label={t("cta")} />
        </div>
      </div>
    </section>
  );
}

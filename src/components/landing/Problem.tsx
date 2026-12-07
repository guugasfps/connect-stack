import { useTranslations } from "next-intl";

export function Problem() {
  const t = useTranslations("problem");

  return (
    <section id="problem" className="relative border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
          {t("eyebrow")}
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-paper md:text-4xl">
          {t("title")}
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-mist">{t("body")}</p>
      </div>
    </section>
  );
}

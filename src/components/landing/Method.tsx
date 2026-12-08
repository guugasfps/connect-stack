import { useTranslations } from "next-intl";

const KEYS = ["presence", "cta", "pages"] as const;

export function Method() {
  const t = useTranslations("method");

  return (
    <section id="method" className="relative border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-signal">
            {t("eyebrow")}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-paper md:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-mist">{t("body")}</p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {KEYS.map((key, index) => (
            <div key={key} className="border-t border-line pt-5">
              <p className="font-display text-sm text-fog">0{index + 1}</p>
              <h3 className="mt-2 font-display text-xl font-semibold text-paper">
                {t(`points.${key}.title`)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">
                {t(`points.${key}.body`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useTranslations } from "next-intl";

const KEYS = ["onTime", "direct", "standard"] as const;

export function Values() {
  const t = useTranslations("values");

  return (
    <section id="values" className="relative border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            {t("eyebrow")}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-paper md:text-4xl">
            {t("title")}
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-line bg-ink-soft/60 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-fog">
              {t("missionLabel")}
            </p>
            <p className="mt-3 text-base leading-relaxed text-mist">{t("mission")}</p>
          </div>
          <div className="rounded-xl border border-line bg-ink-soft/60 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-fog">
              {t("visionLabel")}
            </p>
            <p className="mt-3 text-base leading-relaxed text-mist">{t("vision")}</p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {KEYS.map((key) => (
            <div key={key} className="border-l border-accent/40 pl-4">
              <h3 className="font-display text-lg font-semibold text-paper">
                {t(`items.${key}.title`)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                {t(`items.${key}.body`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

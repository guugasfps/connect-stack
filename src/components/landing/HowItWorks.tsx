import { useTranslations } from "next-intl";

const KEYS = ["brief", "build", "connect"] as const;

export function HowItWorks() {
  const t = useTranslations("how");

  return (
    <section id="how" className="relative border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            {t("eyebrow")}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-paper md:text-4xl">
            {t("title")}
          </h2>
        </div>

        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {KEYS.map((key, index) => (
            <li key={key} className="relative">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 font-display text-sm font-semibold text-accent">
                {index + 1}
              </div>
              <h3 className="font-display text-xl font-semibold text-paper">
                {t(`steps.${key}.title`)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">
                {t(`steps.${key}.body`)}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

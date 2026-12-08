import { useLocale, useTranslations } from "next-intl";
import { PACKAGES, formatBRL } from "@/lib/packages";
import type { PackageId } from "@/lib/whatsapp";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function Packages() {
  const t = useTranslations("packages");
  const locale = useLocale();

  return (
    <section id="packages" className="relative border-t border-line py-20 md:py-28">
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

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <PackageCard
              key={pkg.id}
              id={pkg.id}
              full={formatBRL(pkg.fullPrice, locale)}
              promo={formatBRL(pkg.promoPrice, locale)}
              highlighted={pkg.id === "complete"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function PackageCard({
  id,
  full,
  promo,
  highlighted,
}: {
  id: PackageId;
  full: string;
  promo: string;
  highlighted?: boolean;
}) {
  const t = useTranslations("packages");
  const includes = t.raw(`items.${id}.includes`) as string[];
  const excludes = t.raw(`items.${id}.excludes`) as string[];

  return (
    <article
      className={`flex h-full flex-col rounded-xl border p-6 md:p-7 ${
        highlighted
          ? "border-accent/50 bg-[color-mix(in_srgb,var(--panel)_88%,var(--accent))]"
          : "border-line bg-ink-soft/70"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-fog">
            {t(`items.${id}.tier`)}
          </p>
          <h3 className="mt-1 font-display text-2xl font-semibold text-paper">
            {t(`items.${id}.name`)}
          </h3>
        </div>
        <span className="rounded-md bg-accent/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
          {t("launchBadge")}
        </span>
      </div>

      <div className="mt-5">
        <p className="text-sm text-fog line-through decoration-fog/70">{full}</p>
        <p className="font-display text-4xl font-bold tracking-tight text-paper">
          {promo}
        </p>
        <p className="mt-1 text-xs text-fog">{t("feeNote")}</p>
      </div>

      <p className="mt-5 text-sm leading-relaxed text-mist">
        {t(`items.${id}.summary`)}
      </p>

      <div className="mt-6 space-y-4 text-sm">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            {t("includesLabel")}
          </p>
          <ul className="space-y-2 text-mist">
            {includes.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-fog">
            {t("excludesLabel")}
          </p>
          <ul className="space-y-2 text-fog">
            {excludes.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-fog/70" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-auto pt-7">
        <WhatsAppButton
          message={t(`items.${id}.waMessage`)}
          label={t("cta")}
          variant={highlighted ? "primary" : "secondary"}
          className="w-full"
        />
      </div>
    </article>
  );
}

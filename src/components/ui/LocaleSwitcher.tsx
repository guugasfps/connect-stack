"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";

const LABELS: Record<AppLocale, string> = {
  pt: "PT",
  en: "EN",
};

export function LocaleSwitcher({ label }: { label: string }) {
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const router = useRouter();

  function switchTo(next: AppLocale) {
    if (next === locale) return;
    router.replace(pathname, { locale: next });
  }

  return (
    <div className="inline-flex items-center gap-2" aria-label={label}>
      <span className="text-xs uppercase tracking-[0.18em] text-fog">{label}</span>
      <div className="inline-flex overflow-hidden rounded-md border border-line">
        {(Object.keys(LABELS) as AppLocale[]).map((code) => {
          const active = code === locale;
          return (
            <button
              key={code}
              type="button"
              onClick={() => switchTo(code)}
              className={`px-3 py-1.5 text-xs font-semibold tracking-wider transition ${
                active
                  ? "bg-accent text-ink"
                  : "bg-transparent text-mist hover:bg-panel"
              }`}
              aria-pressed={active}
            >
              {LABELS[code]}
            </button>
          );
        })}
      </div>
    </div>
  );
}

import { useTranslations } from "next-intl";
import { LogoFull } from "@/components/brand/Logo";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden pb-16 pt-28 md:items-center md:pb-24 md:pt-24"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 atmosphere" />
      <div className="pointer-events-none absolute inset-0 -z-10 grid-veil opacity-60" />
      <div
        className="pointer-events-none absolute left-1/2 top-[18%] -z-10 h-[22rem] w-[22rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,var(--ember-glow),transparent_68%)] animate-soft-pulse md:left-auto md:right-[8%] md:translate-x-0"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-16 bottom-10 -z-10 h-[18rem] w-[18rem] rounded-full bg-[radial-gradient(circle,var(--accent-glow),transparent_70%)] md:bottom-24"
        aria-hidden
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-5 md:grid-cols-[1.05fr_0.95fr] md:items-center md:px-8">
        <div>
          <p className="animate-rise font-display text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-signal">
            {t("brand")}
          </p>
          <h1 className="animate-rise-delay-1 mt-4 max-w-xl font-display text-3xl font-semibold leading-[1.08] tracking-tight text-paper sm:text-4xl md:text-5xl">
            {t("tagline")}
          </h1>
          <p className="animate-rise-delay-2 mt-5 max-w-lg text-base leading-relaxed text-mist md:text-lg">
            {t("sub")}
          </p>
          <div className="animate-rise-delay-3 mt-8">
            <WhatsAppButton message={t("ctaMessage")} label={t("cta")} />
          </div>
        </div>

        <div className="animate-rise-delay-2 relative mx-auto w-full max-w-sm md:max-w-md">
          <LogoFull className="w-full drop-shadow-[0_0_40px_rgba(245,158,11,0.18)]" priority />
        </div>
      </div>
    </section>
  );
}

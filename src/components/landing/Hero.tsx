import { useTranslations } from "next-intl";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden pb-16 pt-28 md:items-center md:pb-24 md:pt-24"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 atmosphere" />
      <div className="pointer-events-none absolute inset-0 -z-10 grid-veil opacity-70" />
      <div
        className="pointer-events-none absolute -right-24 top-16 -z-10 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,var(--accent-glow),transparent_65%)] animate-soft-pulse md:right-0"
        aria-hidden
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-5 md:grid-cols-[1.15fr_0.85fr] md:items-end md:px-8">
        <div>
          <p className="animate-rise font-display text-5xl font-bold leading-[0.95] tracking-tight text-paper sm:text-6xl md:text-7xl lg:text-8xl">
            {t("brand")}
          </p>
          <h1 className="animate-rise-delay-1 mt-5 max-w-xl font-display text-2xl font-semibold leading-tight text-accent sm:text-3xl md:text-4xl">
            {t("tagline")}
          </h1>
          <p className="animate-rise-delay-2 mt-5 max-w-lg text-base leading-relaxed text-mist md:text-lg">
            {t("sub")}
          </p>
          <div className="animate-rise-delay-3 mt-8">
            <WhatsAppButton message={t("ctaMessage")} label={t("cta")} />
          </div>
        </div>

        <div className="animate-rise-delay-2 relative hidden md:block" aria-hidden>
          <ConnectionVisual />
        </div>
      </div>
    </section>
  );
}

function ConnectionVisual() {
  return (
    <div className="relative mx-auto aspect-square max-w-md">
      <svg viewBox="0 0 400 400" className="h-full w-full text-accent/80">
        <defs>
          <linearGradient id="link" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3ecfbf" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#3ecfbf" stopOpacity="0.8" />
          </linearGradient>
        </defs>
        <circle
          cx="200"
          cy="200"
          r="150"
          fill="none"
          stroke="rgba(160,210,220,0.12)"
          strokeWidth="1"
        />
        <circle
          cx="200"
          cy="200"
          r="95"
          fill="none"
          stroke="rgba(160,210,220,0.16)"
          strokeWidth="1"
        />
        <path
          className="animate-draw"
          d="M80 260 C140 140, 260 140, 320 260"
          fill="none"
          stroke="url(#link)"
          strokeWidth="2"
        />
        <path
          className="animate-draw"
          d="M100 120 C180 180, 220 220, 300 280"
          fill="none"
          stroke="rgba(62,207,191,0.45)"
          strokeWidth="1.5"
        />
        <circle cx="100" cy="120" r="8" fill="#3ecfbf" />
        <circle cx="80" cy="260" r="7" fill="#8aa0ad" />
        <circle cx="320" cy="260" r="9" fill="#3ecfbf" />
        <circle cx="300" cy="280" r="6" fill="#c9d8e0" />
        <circle cx="200" cy="200" r="14" fill="#112433" stroke="#3ecfbf" strokeWidth="2" />
      </svg>
      <p className="absolute bottom-6 left-1/2 w-max -translate-x-1/2 text-xs uppercase tracking-[0.22em] text-fog">
        site · google · whatsapp
      </p>
    </div>
  );
}

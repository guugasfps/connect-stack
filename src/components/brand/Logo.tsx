import Image from "next/image";

type Props = {
  className?: string;
  showWordmark?: boolean;
  href?: string;
};

export function Logo({
  className = "",
  showWordmark = true,
  href = "#top",
}: Props) {
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2.5 text-paper transition hover:opacity-90 ${className}`}
      aria-label="Connect Code"
    >
      <Image
        src="/brand/logo-mark.png"
        alt=""
        width={72}
        height={72}
        className="h-9 w-9 shrink-0 bg-transparent object-contain"
        priority
      />
      {showWordmark ? (
        <span className="font-display text-sm font-bold tracking-[0.16em] uppercase">
          Connect <span className="text-ember">Code</span>
        </span>
      ) : null}
    </a>
  );
}

/** Full brand lockup (mark + CONNECT CODE + tagline). */
export function LogoFull({
  className = "w-full max-w-md",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/brand/logo-full.png"
      alt="Connect Code — Sites · Chatbots · Conexões inteligentes"
      width={1024}
      height={1024}
      className={`h-auto bg-transparent object-contain ${className}`}
      priority={priority}
    />
  );
}

export function Mark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <Image
      src="/brand/logo-mark.png"
      alt=""
      width={72}
      height={72}
      className={`bg-transparent object-contain ${className}`}
      aria-hidden
    />
  );
}

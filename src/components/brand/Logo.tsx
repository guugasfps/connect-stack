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
      aria-label="Connect Stack"
    >
      <Mark className="h-8 w-8 shrink-0" />
      {showWordmark ? (
        <span className="font-display text-sm font-bold tracking-[0.14em] uppercase">
          Connect Stack
        </span>
      ) : null}
    </a>
  );
}

export function Mark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <rect width="64" height="64" rx="14" fill="#071018" />
      <circle cx="18" cy="20" r="5.5" fill="#3ecfbf" />
      <circle cx="46" cy="20" r="5.5" fill="#c9d8e0" />
      <circle cx="18" cy="44" r="5.5" fill="#8aa0ad" />
      <circle cx="46" cy="44" r="5.5" fill="#3ecfbf" />
      <circle
        cx="32"
        cy="32"
        r="6.5"
        fill="none"
        stroke="#3ecfbf"
        strokeWidth="2.5"
      />
      <path
        d="M22.5 23.5 L27.5 28.5"
        stroke="#3ecfbf"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M41.5 23.5 L36.5 28.5"
        stroke="#8aa0ad"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M22.5 40.5 L27.5 35.5"
        stroke="#8aa0ad"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M41.5 40.5 L36.5 35.5"
        stroke="#3ecfbf"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

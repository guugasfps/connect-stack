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
      <Mark className="h-8 w-8 shrink-0" />
      {showWordmark ? (
        <span className="font-display text-sm font-bold tracking-[0.14em] uppercase">
          Connect Code
        </span>
      ) : null}
    </a>
  );
}

/** Neuron mark: amber hub + teal/blue axons (Connect Code). */
export function Mark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <radialGradient id="cc-hub" cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#FFE08A" />
          <stop offset="42%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#EA580C" />
        </radialGradient>
        <linearGradient
          id="cc-axon-a"
          x1="32"
          y1="34"
          x2="14"
          y2="12"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#2DD4BF" />
        </linearGradient>
        <linearGradient
          id="cc-axon-b"
          x1="32"
          y1="34"
          x2="50"
          y2="12"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FB923C" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient
          id="cc-axon-c"
          x1="32"
          y1="34"
          x2="54"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#14B8A6" />
        </linearGradient>
        <linearGradient
          id="cc-axon-d"
          x1="32"
          y1="34"
          x2="48"
          y2="54"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#EA580C" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
        <linearGradient
          id="cc-axon-e"
          x1="32"
          y1="34"
          x2="14"
          y2="52"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#2DD4BF" />
        </linearGradient>
        <linearGradient
          id="cc-axon-f"
          x1="32"
          y1="34"
          x2="10"
          y2="30"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FB923C" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="#050B10" />
      <path
        d="M32 34 C26 28 18 20 14 12"
        fill="none"
        stroke="url(#cc-axon-a)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M32 34 C38 27 46 18 50 12"
        fill="none"
        stroke="url(#cc-axon-b)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M32 34 C40 33 48 34 54 36"
        fill="none"
        stroke="url(#cc-axon-c)"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M32 34 C38 42 44 50 48 54"
        fill="none"
        stroke="url(#cc-axon-d)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M32 34 C24 42 18 48 14 52"
        fill="none"
        stroke="url(#cc-axon-e)"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M32 34 C22 32 14 30 10 28"
        fill="none"
        stroke="url(#cc-axon-f)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M32 34 C30 24 28 16 30 8"
        fill="none"
        stroke="url(#cc-axon-b)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="22" cy="22" r="2.1" fill="#FBBF24" />
      <circle cx="42" cy="22" r="2" fill="#FDBA74" />
      <circle cx="44" cy="44" r="1.9" fill="#5EEAD4" />
      <circle cx="20" cy="44" r="1.9" fill="#67E8F9" />
      <circle cx="14" cy="12" r="3.1" fill="#2DD4BF" />
      <circle cx="50" cy="12" r="3" fill="#38BDF8" />
      <circle cx="54" cy="36" r="2.8" fill="#14B8A6" />
      <circle cx="48" cy="54" r="2.9" fill="#22D3EE" />
      <circle cx="14" cy="52" r="2.8" fill="#2DD4BF" />
      <circle cx="10" cy="28" r="2.9" fill="#38BDF8" />
      <circle cx="30" cy="8" r="2.4" fill="#67E8F9" />
      <circle cx="32" cy="34" r="9" fill="url(#cc-hub)" opacity="0.35" />
      <circle cx="32" cy="34" r="5.6" fill="url(#cc-hub)" />
      <circle cx="32" cy="34" r="2.2" fill="#FFF7ED" />
    </svg>
  );
}

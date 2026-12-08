import { whatsappUrl } from "@/lib/whatsapp";

type Props = {
  message: string;
  label: string;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
};

const variants = {
  primary:
    "bg-ember text-ink hover:bg-[color-mix(in_srgb,var(--ember)_86%,white)] shadow-[0_0_24px_color-mix(in_srgb,var(--ember-glow)_80%,transparent)]",
  secondary:
    "bg-transparent text-paper border border-[color-mix(in_srgb,var(--signal)_40%,transparent)] hover:border-signal hover:text-signal",
  ghost:
    "bg-transparent text-mist hover:text-signal underline-offset-4 hover:underline",
};

export function WhatsAppButton({
  message,
  label,
  className = "",
  variant = "primary",
}: Props) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold tracking-wide transition duration-200 ${variants[variant]} ${className}`}
    >
      <WhatsAppIcon className="h-4 w-4" />
      {label}
    </a>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 2.08.62 4.02 1.7 5.64L2 22l4.7-1.8a9.8 9.8 0 0 0 5.34 1.56h.01c5.46 0 9.89-4.4 9.89-9.83S17.5 2 12.04 2Zm5.75 13.95c-.24.67-1.4 1.23-1.93 1.31-.5.07-1.12.1-1.81-.11-.42-.13-.95-.31-1.64-.6-2.89-1.25-4.77-4.17-4.91-4.36-.14-.2-1.15-1.53-1.15-2.92 0-1.39.73-2.07.99-2.35.26-.28.57-.35.76-.35h.55c.17 0 .4-.07.63.48.24.56.81 1.98.88 2.12.07.14.12.31.02.5-.1.2-.15.31-.3.48-.14.17-.3.37-.43.5-.14.14-.29.29-.12.56.17.28.75 1.23 1.61 2 .1.99 2.03 1.83 2.33 1.97.3.14.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.28.1 1.75.83 2.05.98.3.14.5.22.57.34.08.12.08.7-.16 1.37Z" />
    </svg>
  );
}

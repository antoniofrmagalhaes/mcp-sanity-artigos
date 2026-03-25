import { ExternalLink } from "lucide-react";

type CtaButtonProps = Readonly<{
  children: React.ReactNode;
  className?: string;
}>;

export default function CtaButton({
  children,
  className = "",
}: CtaButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex min-w-[258px] items-center justify-center gap-2 bg-[linear-gradient(180deg,#f0c688_0%,#dfac66_100%)] px-8 py-4 text-[15px] font-medium uppercase tracking-[0.05em] text-[var(--color-trust)] shadow-[0_18px_36px_rgba(223,172,102,0.3)] transition-transform duration-200 hover:translate-y-[-1px] ${className}`.trim()}
    >
      {children}
      <ExternalLink
        aria-hidden="true"
        className="h-4 w-4 shrink-0"
        strokeWidth={1.8}
      />
    </button>
  );
}

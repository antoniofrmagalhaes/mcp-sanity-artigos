import { ExternalLink } from 'lucide-react';

type CtaButtonProps = Readonly<{
  children: React.ReactNode;
  className?: string;
}>;

export default function CtaButton({
  children,
  className = '',
}: CtaButtonProps) {
  return (
    <button
      type="button"
      className={`cursor-pointer inline-flex min-w-64.5 items-center justify-center gap-2 bg-[linear-gradient(180deg,#f0c688_0%,#dfac66_100%)] px-8 py-4 text-[15px] font-medium uppercase tracking-[0.05em] text-[var(--color-trust)] shadow-[0_4px_10px_rgba(223,172,102,0.22)] transition-[transform,box-shadow] duration-200 hover:translate-y-[-1px] hover:shadow-[0_10px_22px_rgba(223,172,102,0.34)] ${className}`.trim()}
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

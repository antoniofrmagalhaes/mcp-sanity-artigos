import Link from "next/link";
import { ExternalLink } from "lucide-react";

type CtaButtonProps = Readonly<{
  children: React.ReactNode;
  className?: string;
  href?: string;
}>;

export default function CtaButton({
  children,
  className = "",
  href,
}: CtaButtonProps) {
  const classes = `action-base type-action-label cta-primary-gold ${className}`.trim();

  const content = (
    <>
      {children}
      <ExternalLink
        aria-hidden="true"
        className="h-4 w-4 shrink-0"
        strokeWidth={1.8}
      />
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={`cursor-pointer ${classes}`.trim()}>
      {content}
    </button>
  );
}

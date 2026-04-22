import Link from "next/link";
import { ExternalLink } from "lucide-react";

type CtaButtonProps = Readonly<{
  children: React.ReactNode;
  className?: string;
  href?: string;
  variant?: "primary-gold" | "solid-dark";
  withIcon?: boolean;
}>;

export default function CtaButton({
  children,
  className = "",
  href,
  variant = "primary-gold",
  withIcon = true,
}: CtaButtonProps) {
  const variantClass = variant === "solid-dark" ? "cta-solid-dark" : "cta-primary-gold";
  const classes = `action-base type-action-label ${variantClass} ${className}`.trim();

  const content = (
    <>
      {children}
      {withIcon ? (
        <ExternalLink aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={1.8} />
      ) : null}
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

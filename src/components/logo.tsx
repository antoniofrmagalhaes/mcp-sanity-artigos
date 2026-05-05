import Link from "next/link";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import { siteContent } from "@/content/site-content";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const logoSizeClasses = {
  header: {
    brand: "text-[15px]",
    subtitle: "mt-[3px] text-[9px]",
  },
  footer: {
    brand: "text-[25px] sm:text-[28px]",
    subtitle: "mt-[6px] text-[10px] sm:text-[11px]",
  },
};

type LogoProps = Readonly<{
  className?: string;
  href?: string;
  size?: keyof typeof logoSizeClasses;
}>;

export default function Logo({ className, href = "/", size = "header" }: LogoProps) {
  const content = siteContent.pages.home.hero;
  const sizeClasses = logoSizeClasses[size];

  return (
    <Link
      href={href}
      aria-label={siteContent.layout.header.logoAlt}
      className={["block w-fit text-left", outfit.className, className].filter(Boolean).join(" ")}
    >
      <div
        className={[
          "font-normal uppercase tracking-[0.14em] text-[#f5f0e8]",
          cormorantGaramond.className,
          sizeClasses.brand,
        ].join(" ")}
      >
        {content.brandName}
      </div>
      <div
        className={["uppercase tracking-[0.22em] text-[#c9a96e]", sizeClasses.subtitle].join(" ")}
      >
        {content.brandSubtitle}
      </div>
    </Link>
  );
}

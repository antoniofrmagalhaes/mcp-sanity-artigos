'use client';

import Image from "next/image";
import { useEffect, useState } from "react";

type HomeHeroBackgroundMediaProps = {
  imageSrc: string;
  imageAlt: string;
  videoSrc: string;
};

type NetworkInformationLike = {
  effectiveType?: string;
  saveData?: boolean;
};

function shouldRenderVideo() {
  if (typeof window === "undefined") {
    return false;
  }

  const isMobileViewport = window.matchMedia("(max-width: 767px)").matches;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const connection = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
  const effectiveType = connection?.effectiveType ?? "";
  const isLimitedConnection = connection?.saveData || /(^|-)2g|3g/.test(effectiveType);

  return !isMobileViewport && !prefersReducedMotion && !isLimitedConnection;
}

export default function HomeHeroBackgroundMedia({
  imageSrc,
  imageAlt,
  videoSrc,
}: Readonly<HomeHeroBackgroundMediaProps>) {
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setShowVideo(shouldRenderVideo());
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {showVideo ? (
        <video
          className="hero-video-background absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster={imageSrc}
          aria-hidden="true"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      ) : null}
    </>
  );
}
